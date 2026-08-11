from __future__ import annotations

import asyncio
from typing import Any

import asyncpg
from dotenv import load_dotenv
from telethon import TelegramClient, functions
from telethon.errors import SessionPasswordNeededError
from telethon.sessions import StringSession
from asyncpg import Connection

from database import (
    create_table_last24,
    create_table_messages24,
    get_last_message_id,
    init_last_message,
    insert_message,
    update_last_message_id,
)
from schemas import (
    ServiceSettings,
    build_listing_record,
    parse_extra_bot_message,
    parse_main_bot_message,
)

load_dotenv()

SETTINGS = ServiceSettings.from_env()

def _is_main_channel(channel_name: str) -> bool:
    return channel_name == SETTINGS.channel_username


async def read_channel(
    client: TelegramClient,
    entity: Any,
    db_connection: Connection,
    last_message_id: int,
    channel_name: str,
    lock: asyncio.Lock,
) -> None:
    try:
        async with lock:
            print('getting messages')
            messages = await client.get_messages(entity, limit=10)
            print('checking new')
            new_messages = [message for message in messages if message.id > last_message_id]
        if new_messages:
            last_message_id = new_messages[0].id
            for message in new_messages:
                raw_text = message.raw_text or ''
                parsed_listing = parse_main_bot_message(raw_text) if _is_main_channel(channel_name) else parse_extra_bot_message(raw_text)
                listing = build_listing_record(
                    message_id=message.id,
                    parsed_listing=parsed_listing,
                    crawler=channel_name,
                    added_dttm=message.date,
                )
                print(message.id)
                await insert_message(db_connection, listing)
            await update_last_message_id(db_connection, last_message_id, channel_name)
    except Exception as e:
        print(f'Error reading channel: {e}')

async def main() -> None:
    client = TelegramClient(StringSession(SETTINGS.session), SETTINGS.api_id, SETTINGS.api_hash)

    db_connection: Connection = await asyncpg.connect(SETTINGS.database_url)
    

    try:
        await client.start()
        print('creating table')
        await create_table_messages24(db_connection)
       
        await create_table_last24(db_connection)
        print('populating table ')
        await init_last_message(db_connection, SETTINGS.channel_username)
        await init_last_message(db_connection, SETTINGS.extra_channel_username)
        print('Telegram client started')
        last_message_id = await get_last_message_id(db_connection, SETTINGS.channel_username)
        last_message_extra_id = await get_last_message_id(db_connection, SETTINGS.extra_channel_username)
        entity = await client.get_entity(SETTINGS.channel_username)
        entity_extra = await client.get_entity(SETTINGS.extra_channel_username)
        lock = asyncio.Lock()

        while True:
            await asyncio.gather(
                read_channel(client, entity, db_connection, last_message_id, SETTINGS.channel_username, lock),
                read_channel(client, entity_extra, db_connection, last_message_extra_id, SETTINGS.extra_channel_username, lock)
            )
            last_message_id = await get_last_message_id(db_connection, SETTINGS.channel_username)
            last_message_extra_id = await get_last_message_id(db_connection, SETTINGS.extra_channel_username)
            await asyncio.sleep(300)

    except SessionPasswordNeededError:
        code = await asyncio.to_thread(
            input,
            'Please enter the two-factor authentication code from your Telegram app: ',
        )
        await client(functions.auth.CheckPasswordRequest(code=code))
    except Exception as e:
        print(f'Error: {e}')
    finally:
        await client.disconnect()
        await db_connection.close()


if __name__ == '__main__':
    asyncio.run(main())

