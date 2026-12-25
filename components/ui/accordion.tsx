'use client';
import * as React from 'react';
import { Accordion } from 'radix-ui';
import { Plus } from 'lucide-react';
export const AccordionRoot = Accordion.Root;
export const AccordionItem = Accordion.Item;
export function AccordionTrigger({children,...props}:React.ComponentProps<typeof Accordion.Trigger>) {
 return <Accordion.Header><Accordion.Trigger className="faq-trigger" {...props}>{children}<Plus size={17} aria-hidden="true"/></Accordion.Trigger></Accordion.Header>;
}
export function AccordionContent({children,...props}:React.ComponentProps<typeof Accordion.Content>) {
 return <Accordion.Content className="faq-answer" {...props}><p>{children}</p></Accordion.Content>;
}
