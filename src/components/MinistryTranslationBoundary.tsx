"use client";

import { cloneElement, Fragment, isValidElement, type ReactElement, type ReactNode } from "react";
import type { MinistryLanguage } from "@/lib/ministry-i18n";
import { translateMinistryText } from "@/lib/ministry-i18n";

const textAttributes = ["aria-label", "aria-description", "placeholder", "title", "alt"] as const;

function translateNode(node: ReactNode, language: MinistryLanguage): ReactNode {
  if (typeof node === "string") return translateMinistryText(node, language);
  if (Array.isArray(node)) return node.map((child, index) => <Fragment key={index}>{translateNode(child, language)}</Fragment>);
  if (!isValidElement(node)) return node;
  const element = node as ReactElement<Record<string, unknown>>;
  const props = { ...element.props };
  if (props["data-ministry-translate"] === "false") return node;
  for (const attribute of textAttributes) {
    if (typeof props[attribute] === "string") props[attribute] = translateMinistryText(props[attribute] as string, language);
  }
  if (props.children !== undefined) props.children = translateNode(props.children as ReactNode, language);
  return cloneElement(element, props);
}

export default function MinistryTranslationBoundary({ language, children }: { language: MinistryLanguage; children: ReactNode }) {
  return <>{translateNode(children, language)}</>;
}
