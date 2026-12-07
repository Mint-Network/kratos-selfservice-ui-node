import { isUiNodeInputAttributes } from "./ui_nodes"
import { UiNode } from "@ory/client"

/**
 * Identity traits that exist in the Kratos identity schema but must never be
 * rendered on the registration page. The data stays in the identity's traits
 * (set through the Kratos admin API); only the form inputs are dropped.
 */
export const HIDDEN_REGISTRATION_TRAITS = ["traits.gridUser"]

const isHiddenTrait = (name: string) =>
  HIDDEN_REGISTRATION_TRAITS.some(
    (prefix) => name === prefix || name.startsWith(prefix + "."),
  )

/**
 * Removes the input nodes of hidden traits so they are not in the HTML at all.
 */
export const withoutHiddenTraitNodes = (nodes: UiNode[]): UiNode[] =>
  nodes.filter(
    (node) =>
      !(
        isUiNodeInputAttributes(node.attributes) &&
        isHiddenTrait(node.attributes.name)
      ),
  )
