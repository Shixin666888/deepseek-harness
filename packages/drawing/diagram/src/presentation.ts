/** Pure presentation intents for the `diagram` tool, kept out of the plugin entry. */

import type { GenericCallView, GenericResultView, ToolResult } from '@deepseek-ai/dsh-tools'

/** The validated `diagram` arguments these presenters read. */
interface DiagramPresentationArgs {
  readonly file: string
}

/**
 * Pure pending-card intent: a generic card pointing at the touched file.
 * @param args - the validated tool arguments.
 * @returns the pending-card render intent.
 */
export function presentDiagramCall(args: DiagramPresentationArgs): GenericCallView {
  return { card: 'generic', title: `Diagram ${args.file}`, locations: [{ path: args.file }] }
}

/**
 * Pure completed-card intent: a generic card, absent for failed calls.
 * @param args - the validated tool arguments.
 * @param result - the settled tool result.
 * @returns the completed-card render intent, or undefined for failed calls.
 */
export function presentDiagramResult(
  args: DiagramPresentationArgs,
  result: ToolResult,
): GenericResultView | undefined {
  if (result.isError) return undefined
  return { card: 'generic', title: `Diagram ${args.file}` }
}
