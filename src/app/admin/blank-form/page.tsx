import { createClient } from "@/lib/supabase/server";
import type { Shelter } from "@/lib/types";
import { PrintButton } from "../print/PrintButton";

export const dynamic = "force-dynamic";

// 手書きで提出してもらうための記入用紙（A4縦・1世帯1枚）。
// 項目は登録フォームと同じ。指定避難場所の選択肢はデータベースの一覧から並べる。
const MEMBER_ROWS = 5;

const th = "border border-slate-500 bg-slate-100 px-1.5 py-1 text-center font-semibold";
const td = "border border-slate-500 px-1.5";
const sectionTitle = "mb-1 mt-4 text-[10.5pt] font-bold";

export default async function BlankFormPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("shelters")
    .select("id, name, sort_order")
    .order("sort_order", { ascending: true });
  const shelters = (data as Shelter[] | null) ?? [];

  return (
    <div className="w-[766px] max-w-none bg-white p-6 text-[9pt] leading-snug text-slate-900 print:w-full print:p-0">
      <style>{`
        @page {
          size: A4 portrait;
          margin: 10mm;
        }
      `}</style>
      <div className="mb-4 flex items-center justify-between print:hidden">
        <h1 className="text-lg font-bold">記入用紙（手書き用）プレビュー</h1>
        <PrintButton />
      </div>

      <div className="flex items-end justify-between border-b-[1.5px] border-slate-800 pb-1">
        <h1 className="text-[15pt] font-bold">緊急連絡先情報 登録用紙</h1>
        <span className="text-[9pt]">大阪府枚方市津田会衆（22046）</span>
      </div>
      <div className="mt-1 text-right">記入日：　　　　年　　　月　　　日</div>

      {/* 本人情報 */}
      <h2 className={sectionTitle}>本人情報</h2>
      <table className="w-full table-fixed border-collapse">
        <colgroup>
          <col className="w-[16%]" />
          <col className="w-[34%]" />
          <col className="w-[14%]" />
          <col className="w-[36%]" />
        </colgroup>
        <tbody>
          <tr className="h-[10mm]">
            <th className={th}>氏名</th>
            <td className={td} />
            <th className={th}>ふりがな</th>
            <td className={td} />
          </tr>
          <tr className="h-[12mm]">
            <th className={th}>住所</th>
            <td className={`${td} align-top pt-1`} colSpan={3}>
              〒
            </td>
          </tr>
          <tr className="h-[10mm]">
            <th className={th}>電話番号</th>
            <td className={td} colSpan={3}>
              <div className="flex gap-6">
                <span className="flex-1">①</span>
                <span className="flex-1">②</span>
              </div>
            </td>
          </tr>
          <tr className="h-[10mm]">
            <th className={th}>生年月日</th>
            <td className={td} colSpan={3}>
              　　　　　　　年　　　　月　　　　日
              <span className="ml-3 text-[8pt] text-slate-600">（西暦・和暦のどちらでも構いません）</span>
            </td>
          </tr>
          <tr>
            <th className={th}>
              指定避難場所
              <div className="text-[7.5pt] font-normal text-slate-600">わかる場合のみ</div>
            </th>
            <td className={`${td} py-1.5`} colSpan={3}>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <span>□ わからない</span>
                {shelters.map((s) => (
                  <span key={s.id}>□ {s.name}</span>
                ))}
                <span>
                  □ その他（
                  <span className="inline-block w-[45mm]" />）
                </span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      {/* 同居人 */}
      <h2 className={sectionTitle}>
        同居人情報 <span className="text-[8.5pt] font-normal">（5人まで）</span>
      </h2>
      <p className="mb-1 text-[8pt] text-slate-600">
        電話番号は、本人と別の番号がある場合のみ記入してください。エホバの証人の方は、JW 欄に✓を付けてください。
      </p>
      <MemberTable kind="cohabitant" />

      {/* 緊急連絡先 */}
      <h2 className={sectionTitle}>
        緊急連絡先情報（非同居） <span className="text-[8.5pt] font-normal">（5人まで）</span>
      </h2>
      <p className="mb-1 text-[8pt] text-slate-600">
        緊急連絡先はエホバの証人でなくても構いません。同じ災害に被災しにくい別の地域にお住まいの方がいれば、その方をご登録ください。（近くにお住まいの方でも構いません）エホバの証人の方は、JW 欄に✓を付けてください。
      </p>
      <MemberTable kind="contact" />

      {/* 同意 */}
      <div className="mt-4 border border-slate-500 px-3 py-2">
        <p>この情報は長老団で共有され、緊急時に長老から直接連絡が入ることがあります。</p>
        <p>緊急連絡先としてご登録いただく方には、登録することをお伝えください。</p>
        <p>登録内容の変更や削除を希望される場合は、書記にご連絡ください。</p>
        <p className="mt-1.5 font-semibold">□ 上記内容に同意します</p>
      </div>

      <p className="mt-2 text-right text-[8.5pt]">記入後は、書記に直接お渡しください。</p>
    </div>
  );
}

function MemberTable({ kind }: { kind: "cohabitant" | "contact" }) {
  const isContact = kind === "contact";
  return (
    <table className="w-full table-fixed border-collapse">
      <colgroup>
        <col className="w-[4%]" />
        <col className="w-[25%]" />
        <col className="w-[23%]" />
        <col className="w-[11%]" />
        <col className="w-[31%]" />
        <col className="w-[6%]" />
      </colgroup>
      <thead>
        <tr>
          <th className={th} />
          <th className={th}>氏名</th>
          <th className={th}>ふりがな</th>
          <th className={th}>続柄</th>
          <th className={th}>{isContact ? "電話番号（2つまで）" : "電話番号"}</th>
          <th className={th}>JW</th>
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: MEMBER_ROWS }, (_, i) => (
          <tr key={i} className={isContact ? "h-[12mm]" : "h-[9mm]"}>
            <td className={`${td} text-center text-slate-500`}>{i + 1}</td>
            <td className={td} />
            <td className={td} />
            <td className={td} />
            <td className={td}>
              {isContact && (
                <div className="flex flex-col justify-around gap-2 text-slate-500">
                  <span>①</span>
                  <span>②</span>
                </div>
              )}
            </td>
            <td className={`${td} text-center text-[11pt]`}>□</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
