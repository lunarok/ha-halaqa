"""LLM tools: the Assist intents, for a conversation agent such as Claude.

Home Assistant no longer hands every registered intent to LLM agents: they only
see the ones an integration offers through this platform. The tools are part of the « Assist »
API that is ticked in the agent's settings.
"""

from __future__ import annotations

from homeassistant.components.llm import LLMTools
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import intent
from homeassistant.helpers.llm import (
    LLM_API_ASSIST,
    IntentTool,
    LLMContext,
    ToolAnnotations,
)

from .const import DOMAIN
from .intent import INTENT_GET_PROGRESS, INTENT_PLAY, INTENT_STOP, loaded_runtime

TOOLS = {
    INTENT_GET_PROGRESS: (
        "Halaqa progress",
        ToolAnnotations(read_only=True, destructive=False, idempotent=True, open_world=False),
    ),
    INTENT_PLAY: (
        "Play a recitation",
        ToolAnnotations(destructive=False, open_world=True),
    ),
    INTENT_STOP: (
        "Stop the recitation",
        ToolAnnotations(destructive=False, idempotent=True, open_world=False),
    ),
}

PROMPT = (
    f"To let someone hear the Quran, call {DOMAIN}__{INTENT_PLAY}: do not recite it "
    "yourself and do not search for it on a media player. "
    "When a Halaqa tool answers with a question (which person, which speaker), ask "
    "it to the user, then call the tool again with the answer."
)


@callback
def async_get_tools(
    hass: HomeAssistant, llm_context: LLMContext, api_id: str
) -> LLMTools | None:
    """Return the Halaqa tools of the Assist API."""
    if api_id != LLM_API_ASSIST or loaded_runtime(hass) is None:
        return None
    tools = [
        IntentTool(
            f"{DOMAIN}__{handler.intent_type}",
            handler,
            title=TOOLS[handler.intent_type][0],
            integration=DOMAIN,
            annotations=TOOLS[handler.intent_type][1],
        )
        for handler in intent.async_get(hass)
        if handler.intent_type in TOOLS
    ]
    return LLMTools(tools=tools, prompt=PROMPT) if tools else None
