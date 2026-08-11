from __future__ import annotations

from datetime import datetime
from typing import Any

from pydantic import BaseModel, ConfigDict, Field, field_validator


HTTPS_PREFIX = 'https:'


class ParsedTelegramListing(BaseModel):
    model_config = ConfigDict(extra='forbid', frozen=True, str_strip_whitespace=True)

    title: str
    price: str
    size: str
    address: str
    url: str

    @field_validator('title', 'price', 'size', 'address', 'url')
    @classmethod
    def ensure_non_empty(cls, value: str) -> str:
        if not value:
            raise ValueError('listing field must not be empty')
        return value

    @field_validator('url')
    @classmethod
    def ensure_https_url(cls, value: str) -> str:
        if not value.startswith(HTTPS_PREFIX + '//'):
            raise ValueError(f'listing url must start with {HTTPS_PREFIX}//')
        return value


class ListingRecord(BaseModel):
    model_config = ConfigDict(extra='forbid', frozen=True, str_strip_whitespace=True)

    message_id: int = Field(gt=0)
    image: str = ''
    url: str
    title: str
    price: str
    size: str
    rooms: str = ''
    address: str
    crawler: str
    source_from: str = ''
    source_to: str = ''
    images: str = ''
    total_price: str = ''
    added_dttm: datetime

    @field_validator('image', 'rooms', 'source_from', 'source_to', 'images', 'total_price', mode='before')
    @classmethod
    def normalize_optional_text(cls, value: Any) -> str:
        if value is None:
            return ''
        if isinstance(value, str):
            return value.strip()
        return str(value)

    @field_validator('url', 'title', 'price', 'size', 'address', 'crawler')
    @classmethod
    def ensure_non_empty(cls, value: str) -> str:
        if not value:
            raise ValueError('listing field must not be empty')
        return value

    @field_validator('url')
    @classmethod
    def ensure_https_url(cls, value: str) -> str:
        if not value.startswith(HTTPS_PREFIX + '//'):
            raise ValueError(f'listing url must start with {HTTPS_PREFIX}//')
        return value

    @classmethod
    def from_parts(cls, message_id: int, parts: ParsedTelegramListing, crawler: str, added_dttm: datetime) -> ListingRecord:
        return cls(
            message_id=message_id,
            url=parts.url,
            title=parts.title,
            price=parts.price,
            size=parts.size,
            address=parts.address,
            crawler=crawler,
            added_dttm=added_dttm,
        )

    def to_db_values(self) -> tuple[Any, ...]:
        return (
            self.message_id,
            self.image,
            self.url,
            self.title,
            self.price,
            self.size,
            self.rooms,
            self.address,
            self.crawler,
            self.source_from,
            self.source_to,
            self.images,
            self.total_price,
            self.added_dttm.strftime('%d/%m/%Y, %H:%M:%S'),
        )


def parse_main_bot_message(raw_text: str) -> ParsedTelegramListing:
    try:
        title = raw_text.split('Price: ')[0]
        remainder = raw_text.split('Price: ')[1]
        price = remainder.split('Size: ')[0]
        remainder = remainder.split('Size: ')[1]
        size = remainder.split('Location: ')[0]
        address_full = remainder.split('Location: ')[1]
        address = address_full.split(HTTPS_PREFIX)[0]
        url = HTTPS_PREFIX + address_full.split(HTTPS_PREFIX)[1]
    except IndexError as exc:
        raise ValueError('invalid berlin_apartment_bot message format') from exc

    return ParsedTelegramListing.model_validate(
        {
            'title': title,
            'price': price,
            'size': size,
            'address': address,
            'url': url,
        }
    )


def parse_extra_bot_message(raw_text: str) -> ParsedTelegramListing:
    lines = raw_text.split('\n')
    try:
        title = lines[0]
        price = lines[3].split('Preis: ')[1]
        size = lines[2].split('Größe: ')[1]
        address = 'Berlin'
        url = lines[5]
    except IndexError as exc:
        raise ValueError('invalid extra channel message format') from exc

    return ParsedTelegramListing.model_validate(
        {
            'title': title,
            'price': price,
            'size': size,
            'address': address,
            'url': url,
        }
    )


def build_listing_record(
    message_id: int,
    parsed_listing: ParsedTelegramListing,
    crawler: str,
    added_dttm: datetime,
) -> ListingRecord:
    return ListingRecord.from_parts(message_id=message_id, parts=parsed_listing, crawler=crawler, added_dttm=added_dttm)