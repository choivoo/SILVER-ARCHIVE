"use client";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { SelectField } from "@/components/ui/fields";
import { cn } from "@/lib/utils";

type State = "idle" | "wait" | "flash" | "hit" | "early" | "late";
/** 섬광에 반응하는 연습기. 허용 시간은 게임 수치가 아니라 연습용 설정이다. */
export function DrillCard() {
  const [state, setState] = useState<State>("idle");
  const [windowMs, setWindowMs] = useState<"600" | "400" | "300">("600");
  const [log, setLog] = useState<{ ok: boolean; ms: number | null }[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const since = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const finish = (s: State, ok: boolean, ms: number | null) => { clearTimeout(timer.current); setState(s); setLog((l) => [...l.slice(-19), { ok, ms }]); };
  const start = () => {
    setState("wait");
    timer.current = setTimeout(() => {
      since.current = performance.now();
      setState("flash");
      timer.current = setTimeout(() => finish("late", false, null), Number(windowMs));
    }, 1200 + Math.random() * 2300);
  };
  const press = () => {
    if (state === "wait") finish("early", false, null);
    else if (state === "flash") finish("hit", true, Math.round(performance.now() - since.current));
    else start();
  };
  const text = { idle: "눌러서 시작", wait: "기다리세요", flash: "지금!", hit: `성공 ${log.at(-1)?.ms ?? 0}ms · 다시 누르기`, early: "너무 빨랐습니다 · 다시 누르기", late: "늦었습니다 · 다시 누르기" }[state];
  const oks = log.filter((l) => l.ok);
  return (
    <div className="grid gap-5 md:grid-cols-[1fr_16rem]">
      <button type="button" onClick={press} aria-live="assertive" className={cn("min-h-44 rounded border text-2xl font-semibold select-none", state === "flash" ? "border-gold bg-gold text-ink" : state === "hit" ? "border-ok bg-panel text-ok" : state === "early" || state === "late" ? "border-bad bg-panel text-bad" : "border-line bg-panel")}>{text}</button>
      <div className="space-y-4">
        <SelectField label="허용 시간" value={windowMs} onChange={setWindowMs} options={[{ value: "600", label: "여유 (0.6초)" }, { value: "400", label: "보통 (0.4초)" }, { value: "300", label: "빠름 (0.3초)" }]} hint="연습용 값입니다. 게임의 실제 패링 판정 시간은 공개되지 않았습니다." />
        <p aria-live="polite">{log.length ? <>성공 <strong>{oks.length}/{log.length}</strong>{oks.length > 0 && <>, 평균 반응 <strong>{Math.round(oks.reduce((s, l) => s + l.ms!, 0) / oks.length)}ms</strong></>}</> : "화면이 금색으로 바뀌는 순간 누르세요."}</p>
        {log.length > 0 && <Button size="sm" variant="ghost" onClick={() => { clearTimeout(timer.current); setLog([]); setState("idle"); }}>기록 지우기</Button>}
      </div>
    </div>
  );
}
