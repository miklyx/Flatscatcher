from __future__ import annotations

from asyncpg import Connection

from schemas.listing import ListingRecord


async def create_table_messages24(connection: Connection) -> None:
    query = """
    CREATE TABLE IF NOT EXISTS messages24 (
      
      id int8 NULL,
      image text NULL,
      url text NULL,
      title text NULL,
      price text NULL,
      "size" text NULL,
      rooms text NULL,
      address text NULL,
      crawler text NULL,
      "from" text NULL,
      "to" text NULL,
      images text NULL,
      total_price text NULL,
      added_dttm text NULL
    );
    """
    await connection.execute(query)

  async def create_table_last24(connection: Connection) -> None:
    query = """
    CREATE TABLE IF NOT EXISTS last_message24 (
        id serial PRIMARY KEY,
      message_id bigint NOT NULL,
      channel text NOT NULL UNIQUE
    );
    """
    await connection.execute(query)


  async def insert_message(connection: Connection, record: ListingRecord) -> None:
    query = """
      INSERT INTO messages24 (
      
      id,
      image,
      url,
      title,
      price,
      "size",
      rooms,
      address,
      crawler,
      "from",
      "to",
      images,
      total_price,
      added_dttm
    ) VALUES (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14);
    """
    await connection.execute(query, *record.to_db_values())

  async def get_last_message_id(connection: Connection, channel: str) -> int:
    query = "SELECT message_id FROM last_message24 where channel=$1;"
    result = await connection.fetchval(query, channel)
    return int(result) if result is not None else 0

  async def update_last_message_id(connection: Connection, message_id: int, channel: str) -> None:
    query = """
      INSERT INTO last_message24 (message_id, channel)
      VALUES ($1, $2)
      ON CONFLICT (channel)
      DO UPDATE SET message_id = EXCLUDED.message_id;
    """
    await connection.execute(query, message_id, channel)

  async def init_last_message(connection: Connection, channel: str) -> None:
    query = """
      INSERT INTO last_message24 (message_id, channel)
      VALUES (1, $1)
      ON CONFLICT (channel)
      DO UPDATE SET message_id = EXCLUDED.message_id
    """
    await connection.execute(query, channel)