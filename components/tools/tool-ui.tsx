"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import React, { createContext, useRef } from "react";

// Context 用于在 ToolCard 和 ToolResult 之间共享 ref
interface ToolCardContextValue {
    cardRef: React.RefObject<HTMLDivElement | null>;
    tool?: { title?: string; name?: string; icon?: string; slug?: string };
}

const ToolCardContext = createContext<ToolCardContextValue | null>(null);

interface ToolCardProps extends React.ComponentProps<typeof Card> {
    title?: string;
    description?: string;
    children: React.ReactNode;
    /** 工具信息，用于报告生成和分享（会传递给内部的 ToolResult） */
    tool?: { title?: string; name?: string; icon?: string; slug?: string };
}

export const ToolCard = React.forwardRef<HTMLDivElement, ToolCardProps>(
    ({ title = '', description = '', children, className, tool, ...props }, ref) => {
        const internalRef = useRef<HTMLDivElement>(null);
        // 使用外部传入的 ref 或内部 ref
        const cardRef = (ref as React.RefObject<HTMLDivElement>) || internalRef;

        return (
            <ToolCardContext.Provider value={{ cardRef, tool }}>
                <Card
                    ref={cardRef}
                    data-tool-card
                    className={cn(
                        "block w-full border-0 shadow-none bg-transparent md:border md:shadow-sm md:bg-card",
                        className
                    )}
                    {...props}
                >
                    <CardContent className="px-0 md:px-6 pt-6">
                        {children}
                    </CardContent>
                </Card>
            </ToolCardContext.Provider>
        );
    }
);

ToolCard.displayName = 'ToolCard';

interface ToolResultProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
    isEmpty?: boolean;
    emptyMessage?: string;
    emptyIcon?: React.ReactNode;
    children: React.ReactNode;
    title?: React.ReactNode;
    extraAction?: React.ReactNode;
    /** 是否启用分享功能（包含下载图片、PDF和社交分享） */
    enableShare?: boolean;
    /** 分享参数（用于生成分享链接的表单数据） */
    shareParams?: Record<string, unknown>;
    /** 工具信息，用于报告生成（如果在 ToolCard 中设置了 tool，这里可以不传） */
    tool?: { title?: string; name?: string; icon?: string; slug?: string };
}

export function ToolResult({
    isEmpty,
    emptyMessage = "Enter details to see results",
    emptyIcon,
    children,
    className,
    title,
    extraAction,
    enableShare: _enableShare = false,
    shareParams: _shareParams,
    tool: _tool,
    ...props
}: ToolResultProps) {
    void _enableShare;
    void _shareParams;
    void _tool;

    return (
        <div
            className={cn(
                "bg-muted/50 rounded-lg p-6 flex flex-col",
                isEmpty && "justify-center",
                className
            )}
            {...props}
        >
            {(title || extraAction) && !isEmpty && (
                <div className="flex items-center justify-between mb-4">
                    {title && <h3 className="font-semibold text-lg">{title}</h3>}
                    {extraAction && <div>{extraAction}</div>}
                </div>
            )}

            {isEmpty ? (
                <div className="text-center text-muted-foreground">
                    {emptyIcon && <div className="mb-2 flex justify-center opacity-20">{emptyIcon}</div>}
                    <p>{emptyMessage}</p>
                </div>
            ) : (
                <>
                    <div className="flex-1">
                        {children}
                    </div>
                </>
            )}
        </div>
    );
}

export function ToolGrid({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={cn("grid gap-8 md:grid-cols-2", className)} {...props}>
            {children}
        </div>
    );
}
