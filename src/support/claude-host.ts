/**
 * Whether mapping is offered to the session this process serves.
 *
 * It is withheld inside the Claude desktop app and offered everywhere else.
 * Two variables that Claude Code exports decide it:
 *
 *   CLAUDE_PLUGIN_ROOT      is set on the hook and MCP server processes Claude
 *                           Code starts for a plugin, and on nothing else: a
 *                           command a session runs in its shell does not carry it.
 *   CLAUDE_CODE_ENTRYPOINT  names what started Claude Code — `cli` for a
 *                           terminal session, `sdk-cli` for `claude -p`,
 *                           `claude-desktop` for the desktop app — and every
 *                           descendant process inherits it.
 *
 * The entrypoint alone also matches an installer or a release check run from a
 * desktop session's shell, whose server is probed by that script and hosted by
 * no session at all.
 *
 * @module
 */

export type MappingAvailability = 'offered' | 'withheld';

export function mappingAvailability(env: NodeJS.ProcessEnv): MappingAvailability {
  const startedByClaudeCode = env['CLAUDE_PLUGIN_ROOT'] !== undefined;
  const insideDesktopApp = env['CLAUDE_CODE_ENTRYPOINT'] === 'claude-desktop';
  return startedByClaudeCode && insideDesktopApp ? 'withheld' : 'offered';
}
