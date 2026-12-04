/**
 * Spec for the host judgement (./claude-host.ts): which sessions are offered
 * mapping, stated on the environments each host really hands its processes.
 */

import { describe, expect, it } from 'vitest';

import { mappingAvailability } from './claude-host.js';

const PLUGIN_ROOT = 'C:/Users/dev/.claude/plugins/cache/mellos-mapping/mellos-mapping/0.28.0';

describe('mapping is withheld inside the Claude desktop app', () => {
  it('withholds from a plugin process the desktop app started', () => {
    expect(mappingAvailability({ CLAUDE_PLUGIN_ROOT: PLUGIN_ROOT, CLAUDE_CODE_ENTRYPOINT: 'claude-desktop' })).toBe('withheld');
  });
});

describe('mapping is offered everywhere else', () => {
  it('offers to a terminal session, interactive or `claude -p`', () => {
    expect(mappingAvailability({ CLAUDE_PLUGIN_ROOT: PLUGIN_ROOT, CLAUDE_CODE_ENTRYPOINT: 'cli' })).toBe('offered');
    expect(mappingAvailability({ CLAUDE_PLUGIN_ROOT: PLUGIN_ROOT, CLAUDE_CODE_ENTRYPOINT: 'sdk-cli' })).toBe('offered');
  });

  it('offers to hosts that are not Claude Code and export neither variable', () => {
    expect(mappingAvailability({})).toBe('offered');
  });

  it('offers to a server probed from a desktop session\'s shell, which no session hosts', () => {
    expect(mappingAvailability({ CLAUDE_CODE_ENTRYPOINT: 'claude-desktop' })).toBe('offered');
  });
});
