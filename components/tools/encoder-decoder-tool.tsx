"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowDownUp } from "lucide-react";
import { toast } from "react-hot-toast";
import { ToolTextarea } from "@/components/tools/common/ToolTextarea";

export interface EncoderOption {
  name: string;
  key: string;
  type: 'switch' | 'select';
  default: any;
  options?: { label: string; value: string }[];
}

export interface EncoderConfig {
  slug: string;
  encode: (input: string, options: Record<string, any>) => string;
  decode: (input: string, options: Record<string, any>) => string;
  options?: EncoderOption[];
  examples?: { input: string; encoded: string }[];
}

interface EncoderDecoderToolProps {
  config: EncoderConfig;
  onResultChange?: (hasResult: boolean) => void;
}

export default function EncoderDecoderTool({ config, onResultChange }: EncoderDecoderToolProps) {
  // We assume the page wrapper sets up the "tool" namespace translation
  const t = useTranslations("tool"); 
  
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [options, setOptions] = useState<Record<string, any>>(() => {
    const defaults: Record<string, any> = {};
    config.options?.forEach(opt => {
      defaults[opt.key] = opt.default;
    });
    return defaults;
  });

  const [error, setError] = useState<string | null>(null);

  const handleConvert = useCallback(() => {
    setError(null);
    try {
      if (!input) {
        setOutput("");
        return;
      }
      
      const result = mode === 'encode' 
        ? config.encode(input, options)
        : config.decode(input, options);
      
      setOutput(result);
    } catch (err: any) {
      setError(err.message || "Conversion failed");
      setOutput("");
    }
  }, [input, mode, options, config]);

  // Auto-convert on changes
  useEffect(() => {
    handleConvert();
  }, [handleConvert]);

  // 通知父组件结果变化
  useEffect(() => {
    if (onResultChange) {
      onResultChange(!!output && !error);
    }
  }, [output, error, onResultChange]);

  // Get example text based on current mode
  const getExampleText = useCallback(() => {
    if (!config.examples || config.examples.length === 0) return undefined;
    const ex = config.examples[0];
    return mode === 'encode' ? ex.input : ex.encoded;
  }, [config.examples, mode]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Card>
        <CardHeader className="pb-3">
          <Tabs value={mode} onValueChange={(v) => setMode(v as 'encode' | 'decode')} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="encode">{t('encode') || 'Encode'}</TabsTrigger>
              <TabsTrigger value="decode">{t('decode') || 'Decode'}</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Input Area */}
          <ToolTextarea
            value={input}
            onChange={setInput}
            label={t('input') || 'Input'}
            placeholder={t('inputPlaceholder') || 'Enter text to convert...'}
            minHeight="min-h-[150px]"
            showCharCount={true}
            showCopyButton={false}
            showPasteButton={true}
            showClearButton={true}
            showExampleButton={config.examples && config.examples.length > 0}
            exampleText={getExampleText()}
          />

          {/* Controls / Options */}
          {config.options && config.options.length > 0 && (
            <div className="flex flex-wrap gap-4 p-4 bg-muted/50 rounded-lg">
               {config.options.map((opt) => (
                 <div key={opt.key} className="flex items-center space-x-2">
                   {opt.type === 'switch' ? (
                     <>
                       <Switch 
                         id={opt.key}
                         checked={options[opt.key]} 
                         onCheckedChange={(checked) => setOptions(prev => ({ ...prev, [opt.key]: checked }))} 
                       />
                       <Label htmlFor={opt.key}>{opt.name}</Label>
                     </>
                   ) : opt.type === 'select' ? (
                     <div className="flex items-center gap-2">
                       <Label>{opt.name}</Label>
                       <Select 
                         value={options[opt.key]} 
                         onValueChange={(val) => setOptions(prev => ({ ...prev, [opt.key]: val }))}
                       >
                         <SelectTrigger className="w-[180px]">
                           <SelectValue placeholder={opt.name} />
                         </SelectTrigger>
                         <SelectContent>
                           {opt.options?.map((o) => (
                             <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                           ))}
                         </SelectContent>
                       </Select>
                     </div>
                   ) : null}
                 </div>
               ))}
            </div>
          )}

          {/* Direction Indicator (Visual only) */}
          <div className="flex justify-center">
            <ArrowDownUp className="w-6 h-6 text-muted-foreground" />
          </div>

          {/* Output Area */}
          <div className="space-y-2">
          
            
            <ToolTextarea
              value={output}
              onChange={() => {}}
              placeholder={t('outputPlaceholder') || 'Result will appear here...'}
              minHeight="min-h-[150px]"
              readOnly={true}
              showCharCount={true}
              showCopyButton={true}
              showPasteButton={false}
              showClearButton={false}
              showExampleButton={false}
              className={error ? 'border-red-500' : ''}
            />
            
            {error && (
              <div className="text-sm text-red-500">
                {error}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
