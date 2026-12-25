import * as React from 'react';
import { Slot } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
const buttonVariants = cva('btn', {variants: {variant: {default:'btn-primary', outline:'btn-outline', ghost:'btn-ghost'}}, defaultVariants:{variant:'default'}});
export function Button({className, variant, asChild, ...props}: React.ComponentProps<'button'> & VariantProps<typeof buttonVariants> & {asChild?:boolean}) {
 const Comp = asChild ? Slot.Root : 'button';
 return <Comp className={cn(buttonVariants({variant}),className)} {...props}/>;
}
