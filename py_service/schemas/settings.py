from __future__ import annotations

import os
from typing import Any

from pydantic import BaseModel, ConfigDict, field_validator


class ServiceSettings(BaseModel):
    model_config = ConfigDict(extra='forbid', frozen=True, str_strip_whitespace=True)

    api_id: int
    api_hash: str
    phone_number: str
    channel_username: str
    extra_channel_username: str
    database_url: str
    session: str

    @field_validator('api_id', mode='before')
    @classmethod
    def parse_api_id(cls, value: Any) -> int:
        if value is None:
            raise ValueError('PY_API_ID is required')

        try:
            return int(str(value).strip())
        except (TypeError, ValueError) as exc:
            raise ValueError('PY_API_ID must be an integer') from exc

    @field_validator('api_hash', 'phone_number', 'channel_username', 'extra_channel_username', 'database_url', 'session')
    @classmethod
    def ensure_non_empty(cls, value: str) -> str:
        if not value:
            raise ValueError('environment value must not be empty')
        return value

    @classmethod
    def from_env(cls) -> ServiceSettings:
        return cls.model_validate(
            {
                'api_id': os.environ.get('PY_API_ID'),
                'api_hash': os.environ.get('PY_API_HASH'),
                'phone_number': os.environ.get('PY_PHONE_NUMBER'),
                'channel_username': os.environ.get('PY_CHANNEL_USERNAME'),
                'extra_channel_username': os.environ.get('PY_CHANNEL_USERNAME_EXTRA'),
                'database_url': os.environ.get('PY_DATABASE_URL'),
                'session': os.environ.get('PY_SESSION'),
            }
        )