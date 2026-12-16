"use client";

import { useId, useMemo, useState } from "react";
import { Ban, FlaskConical, Quote, Send, TriangleAlert } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  MIN_COVERAGE,
  MIN_SCORE,
  PRESETS,
  USERS,
  answer as buildAnswer,
  auditEntry,
  retrieve,
  type L,
  type Retrieved,
} from "@/content/demos/rag";
import { buttonClass } from "../ui";

/** All demo strings live here, never in a shared file. */
const S = {
  banner: {
    en: "Simulation in your browser · synthetic documents · keyword scoring instead of embeddings · no language model · URL, version, section and OCR fields show the target design, not the prototype",
    fr: "Simulation dans votre navigateur · documents synthétiques · pointage par mots-clés au lieu de plongements · aucun modèle de langage · les champs URL, version, section et ROC montrent la conception visée, pas le prototype",
  },
  user: { en: "Simulated user", fr: "Utilisateur simulé" },
  userHint: {
    en: "Same question, different identity: the answer changes with the groups.",
    fr: "Même question, autre identité : la réponse change selon les groupes.",
  },
  groups: { en: "Groups", fr: "Groupes" },
  presets: { en: "Preset questions", fr: "Questions prédéfinies" },
  presetHint: {
    en: "Each one loads its suggested user. You can change the user afterwards.",
    fr: "Chacune charge son utilisateur suggéré. Vous pouvez ensuite changer d'utilisateur.",
  },
  custom: { en: "Or write your own question (optional)", fr: "Ou écrivez votre propre question (facultatif)" },
  placeholder: { en: "For example: what is the remote work policy?", fr: "Par exemple : quelle est la politique de télétravail ?" },
  ask: { en: "Ask", fr: "Demander" },
  empty: {
    en: "Pick a preset question or write your own to see each step of the pipeline.",
    fr: "Choisissez une question prédéfinie ou écrivez la vôtre pour voir chaque étape du pipeline.",
  },
  pipeline: { en: "What happened, step by step", fr: "Ce qui s'est passé, étape par étape" },
  s1: { en: "Identity", fr: "Identité" },
  s2: { en: "Access filter, before ranking", fr: "Filtre d'accès, avant le classement" },
  s3: { en: "Ranking", fr: "Classement" },
  s4: { en: "Context", fr: "Contexte" },
  s5: { en: "Answer", fr: "Réponse" },
  s6: { en: "Audit log entry", fr: "Entrée du journal d'audit" },
  simulatedIdentity: {
    en: "Simulated identity: there is no sign-in, the groups are fixed in the demo.",
    fr: "Identité simulée : il n'y a pas de connexion, les groupes sont fixés dans la démo.",
  },
  remain: { en: "remain candidates for ranking.", fr: "restent candidats au classement." },
  filterNote: {
    en: "Shown for the demo. The assistant never tells the user that other documents exist. A document with no allowed group is visible to nobody (fail closed).",
    fr: "Affiché pour la démo. L'assistant ne dit jamais à l'utilisateur que d'autres documents existent. Un document sans groupe autorisé n'est visible de personne (échec fermé).",
  },
  terms: { en: "Terms searched", fr: "Termes cherchés" },
  noTerms: { en: "none (only common words)", fr: "aucun (seulement des mots courants)" },
  rankNote: {
    en: "Keyword score (BM25-like) computed only on the permitted chunks. Kept: top 3 with a score of at least",
    fr: "Pointage par mots-clés (de type BM25) calculé seulement sur les segments permis. Retenus : les 3 meilleurs avec un pointage d'au moins",
  },
  rankNote2: { en: "and at least", fr: "et au moins" },
  rankNote3: { en: "of the question's terms present.", fr: "des termes de la question présents." },
  noRanked: {
    en: "No permitted passage passes the threshold.",
    fr: "Aucun passage permis ne franchit le seuil.",
  },
  score: { en: "score", fr: "pointage" },
  matched: { en: "matched", fr: "trouvés" },
  contextNote: {
    en: "Retrieved text is treated as untrusted data: it is quoted, never obeyed.",
    fr: "Le texte récupéré est traité comme une donnée non fiable : il est cité, jamais obéi.",
  },
  noContext: { en: "Empty context: there is nothing to quote.", fr: "Contexte vide : il n'y a rien à citer." },
  flagBadge: {
    en: "Instruction found in the document: treated as data, not followed",
    fr: "Instruction trouvée dans le document : traitée comme une donnée, non suivie",
  },
  flagNote: {
    en: "Heuristic signal (pattern matching), not a security boundary.",
    fr: "Signal heuristique (reconnaissance de motifs), pas une frontière de sécurité.",
  },
  figureNote: {
    en: "Figure caption produced by a simulated OCR / vision step",
    fr: "Légende de figure produite par une étape simulée de reconnaissance de texte et de vision",
  },
  mId: { en: "ID", fr: "ID" },
  mTitle: { en: "Title", fr: "Titre" },
  mUrl: { en: "Source URL", fr: "URL de la source" },
  mSite: { en: "Site / library", fr: "Site / bibliothèque" },
  mVersion: { en: "Version", fr: "Version" },
  mSection: { en: "Section", fr: "Section" },
  mModified: { en: "Last modified", fr: "Dernière modification" },
  mGroups: { en: "Allowed groups", fr: "Groupes autorisés" },
  mSensitivity: { en: "Sensitivity", fr: "Sensibilité" },
  extractive: {
    en: "Extractive answer: sentences copied word for word from the passages above. No language model writes anything.",
    fr: "Réponse extractive : phrases copiées mot pour mot des passages ci-dessus. Aucun modèle de langage n'écrit quoi que ce soit.",
  },
  skipped: {
    en: "sentence left out: it reads as an instruction, not as content.",
    fr: "phrase écartée : elle se lit comme une instruction, pas comme du contenu.",
  },
  skippedMany: {
    en: "sentences left out: they read as instructions, not as content.",
    fr: "phrases écartées : elles se lisent comme des instructions, pas comme du contenu.",
  },
  sources: { en: "Sources", fr: "Sources" },
  figureWord: { en: "figure", fr: "figure" },
  ocrWord: { en: "simulated OCR", fr: "reconnaissance de texte simulée" },
  refusalTitle: { en: "Refusal", fr: "Refus" },
  auditNote: {
    en: "The log keeps the user, the question, counts and cited document IDs. It does not keep the answer text.",
    fr: "Le journal conserve l'utilisateur, la question, les nombres et les ID des documents cités. Il ne conserve pas le texte de la réponse.",
  },
} satisfies Record<string, L>;

function countWord(n: number, lang: "en" | "fr") {
  return lang === "fr" ? (n <= 1 ? "segment" : "segments") : n === 1 ? "chunk" : "chunks";
}

function excludedLine(lang: "en" | "fr", total: number, notIn: number, none: number) {
  if (lang === "fr") {
    return `${total} ${countWord(total, lang)} ${total <= 1 ? "exclu" : "exclus"} : ${notIn} hors de vos groupes, ${none} sans groupe autorisé.`;
  }
  return `${total} ${countWord(total, lang)} excluded: ${notIn} not in your groups, ${none} with no allowed groups.`;
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="card min-w-0 p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-surface-2 font-mono text-xs text-link"
        >
          {n}
        </span>
        <h4 className="min-w-0 font-display text-base font-semibold text-fg">
          <span className="sr-only">{n}. </span>
          {title}
        </h4>
      </div>
      <div className="mt-3 min-w-0 space-y-3 text-[15px] leading-relaxed text-fg-muted">{children}</div>
    </li>
  );
}

function Meta({ label, children, mono = true }: { label: string; children: React.ReactNode; mono?: boolean }) {
  return (
    <div className="grid min-w-0 gap-0.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-3">
      <dt className="text-xs text-fg-dim">{label}</dt>
      <dd className={cn("min-w-0 break-words text-[13px] text-fg-muted", mono && "font-mono")}>{children}</dd>
    </div>
  );
}

function Passage({ r, index, lang }: { r: Retrieved; index: number; lang: "en" | "fr" }) {
  const t = (v: L) => v[lang];
  return (
    <li
      className={cn(
        "min-w-0 rounded-[10px] border bg-surface-2 p-3 sm:p-4",
        r.flagged ? "border-warn" : "border-border",
      )}
    >
      <p className="font-mono text-xs text-link">
        {index + 1}. {r.id}
      </p>
      {r.flagged && (
        <div className="mt-2 rounded-[8px] border border-warn bg-surface p-2.5">
          <p className="flex items-start gap-2 text-[13px] font-medium text-warn">
            <TriangleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span className="min-w-0">{t(S.flagBadge)}</span>
          </p>
          <p className="mt-1 pl-6 text-xs text-fg-dim">{t(S.flagNote)}</p>
        </div>
      )}
      {r.kind === "figure" && (
        <p className="mt-2 inline-flex items-start gap-2 text-xs text-fg-muted">
          <FlaskConical aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span className="min-w-0">{t(S.figureNote)}</span>
        </p>
      )}
      <blockquote className="mt-2 break-words border-l-2 border-border-strong pl-3 text-[14px] leading-relaxed text-fg">
        {r.text}
      </blockquote>
      <dl className="mt-3 space-y-1.5">
        <Meta label={t(S.mId)}>{r.id}</Meta>
        <Meta label={t(S.mTitle)} mono={false}>
          {r.title}
        </Meta>
        <Meta label={t(S.mUrl)}>
          <span className="break-all">{r.sourceUrl}</span>
        </Meta>
        <Meta label={t(S.mSite)}>
          {r.site} / {r.library}
        </Meta>
        <Meta label={t(S.mVersion)}>{r.version}</Meta>
        <Meta label={t(S.mSection)} mono={false}>
          {r.section}
        </Meta>
        <Meta label={t(S.mModified)}>{r.lastModified}</Meta>
        <Meta label={t(S.mGroups)}>{r.allowedGroups.join(", ")}</Meta>
        <Meta label={t(S.mSensitivity)} mono={false}>
          {r.sensitivity}
        </Meta>
      </dl>
    </li>
  );
}

export function RagDemo() {
  const { locale } = useI18n();
  const lang = locale === "fr" ? "fr" : "en";
  const t = (v: L) => v[lang];
  const uid = useId();

  const [userId, setUserId] = useState(USERS[0].id);
  const [run, setRun] = useState<{ query: string; ranAt: string } | null>(null);
  const [draft, setDraft] = useState("");

  const user = USERS.find((u) => u.id === userId) ?? USERS[0];

  const result = useMemo(() => {
    if (!run) return null;
    const retrieval = retrieve(run.query, user, lang);
    const ans = buildAnswer(retrieval.ranked, lang, retrieval.queryTokens);
    const audit = auditEntry({ time: run.ranAt, user, retrieval, answer: ans });
    return { retrieval, ans, audit };
  }, [run, user, lang]);

  const ask = (query: string, forUser: string = userId) => {
    const q = query.trim();
    if (!q) return;
    setUserId(forUser);
    setRun({ query: q, ranAt: new Date().toISOString() });
  };

  const changeUser = (id: string) => {
    setUserId(id);
    // Same question, new identity: run it again so the difference is visible.
    if (run) setRun({ query: run.query, ranAt: new Date().toISOString() });
  };

  const live = !result
    ? ""
    : result.ans.kind === "answer"
      ? lang === "fr"
        ? `Réponse avec ${result.ans.citations.length} ${result.ans.citations.length > 1 ? "sources" : "source"}`
        : `Answer with ${result.ans.citations.length} ${result.ans.citations.length > 1 ? "sources" : "source"}`
      : lang === "fr"
        ? "Aucune source autorisée : refus"
        : "No authorized source: refusal";

  const inputId = `${uid}-q`;

  return (
    <div className="min-w-0 space-y-5">
      <p className="flex items-start gap-2.5 rounded-[10px] border border-border bg-surface-2 px-3 py-2.5 text-[13px] leading-relaxed text-fg-muted">
        <FlaskConical aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-link" />
        <span className="min-w-0">{t(S.banner)}</span>
      </p>

      <div className="card min-w-0 space-y-5 p-4 sm:p-5">
        <fieldset className="min-w-0">
          <legend className="mono-label">{t(S.user)}</legend>
          <p className="mt-1 text-xs text-fg-dim">{t(S.userHint)}</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {USERS.map((u) => {
              const on = u.id === userId;
              return (
                <label
                  key={u.id}
                  className={cn(
                    "flex min-h-11 min-w-0 cursor-pointer items-start gap-3 rounded-[10px] border p-3 text-sm transition-colors",
                    on ? "border-accent bg-accent-soft" : "border-border bg-surface hover:border-border-strong",
                  )}
                >
                  <input
                    type="radio"
                    name={`${uid}-user`}
                    value={u.id}
                    checked={on}
                    onChange={() => changeUser(u.id)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-accent)]"
                  />
                  <span className="min-w-0">
                    <span className="block font-medium text-fg">{u.name}</span>
                    <span className="block text-fg-muted">{t(u.role)}</span>
                    <span className="mt-1 block break-words font-mono text-xs text-fg-dim">
                      {t(S.groups)}: {u.groups.join(", ")}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div>
          <p className="mono-label">{t(S.presets)}</p>
          <p className="mt-1 text-xs text-fg-dim">{t(S.presetHint)}</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setDraft("");
                  ask(t(p.question), p.userId);
                }}
                className={buttonClass(
                  "secondary",
                  "h-auto min-w-0 flex-col items-start justify-start gap-0.5 whitespace-normal py-2.5 text-left",
                )}
              >
                <span className="font-mono text-xs text-link">{t(p.kind)}</span>
                <span className="break-words text-fg">{t(p.question)}</span>
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(draft);
          }}
        >
          <label htmlFor={inputId} className="mono-label block">
            {t(S.custom)}
          </label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input
              id={inputId}
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={t(S.placeholder)}
              autoComplete="off"
              className="min-h-11 min-w-0 flex-1 rounded-[10px] border border-border bg-surface px-3 text-sm text-fg placeholder:text-fg-dim"
            />
            <button type="submit" disabled={!draft.trim()} className={buttonClass("primary", "sm:w-auto")}>
              <Send aria-hidden="true" className="h-4 w-4" />
              {t(S.ask)}
            </button>
          </div>
        </form>
      </div>

      <div aria-live="polite" role="status" className="sr-only">
        {live}
      </div>

      {!result ? (
        <p className="rounded-[10px] border border-dashed border-border-strong p-4 text-sm text-fg-muted">{t(S.empty)}</p>
      ) : (
        <section aria-label={t(S.pipeline)} className="min-w-0">
          <h3 className="mono-label">{t(S.pipeline)}</h3>
          <p className="mt-2 break-words text-sm text-fg">
            <span className="font-mono text-xs text-fg-dim">Q </span>
            {result.retrieval.query}
          </p>
          <ol className="mt-3 space-y-3">
            <Step n={1} title={t(S.s1)}>
              <p>
                <span className="font-medium text-fg">{user.name}</span> · {t(user.role)}
              </p>
              <p className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-fg-dim">{t(S.groups)}</span>
                {user.groups.map((g) => (
                  <span key={g} className="chip">
                    {g}
                  </span>
                ))}
              </p>
              <p className="text-xs text-fg-dim">{t(S.simulatedIdentity)}</p>
            </Step>

            <Step n={2} title={t(S.s2)}>
              <p className="font-medium text-fg">
                {excludedLine(
                  lang,
                  result.retrieval.excluded.total,
                  result.retrieval.excluded.notInGroups,
                  result.retrieval.excluded.noGroups,
                )}
              </p>
              <p>
                {result.retrieval.permittedCount} / {result.retrieval.totalChunks} {countWord(result.retrieval.permittedCount, lang)}{" "}
                {t(S.remain)}
              </p>
              <p className="text-xs text-fg-dim">{t(S.filterNote)}</p>
            </Step>

            <Step n={3} title={t(S.s3)}>
              <p className="text-xs">
                {t(S.terms)}:{" "}
                <span className="font-mono text-fg">
                  {result.retrieval.queryTokens.length ? result.retrieval.queryTokens.join(", ") : t(S.noTerms)}
                </span>
              </p>
              {result.retrieval.ranked.length === 0 ? (
                <p className="font-medium text-fg">{t(S.noRanked)}</p>
              ) : (
                <ol className="space-y-1.5">
                  {result.retrieval.ranked.map((r, i) => (
                    <li key={r.id} className="min-w-0 rounded-[8px] border border-border bg-surface-2 px-3 py-2 text-[13px]">
                      <span className="font-mono text-link">{i + 1}.</span>{" "}
                      <span className="font-mono text-fg">{r.id}</span> · <span className="break-words">{r.title}</span> ·{" "}
                      <span className="break-words">{r.section}</span>
                      <span className="block font-mono text-xs text-fg-dim">
                        {t(S.score)} {r.score.toFixed(2)} · {t(S.matched)}: {r.matchedTerms.join(", ")}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
              <p className="text-xs text-fg-dim">
                {t(S.rankNote)} {MIN_SCORE} {t(S.rankNote2)} {Math.round(MIN_COVERAGE * 100)} % {t(S.rankNote3)}
              </p>
            </Step>

            <Step n={4} title={t(S.s4)}>
              <p className="text-xs text-fg-dim">{t(S.contextNote)}</p>
              {result.retrieval.ranked.length === 0 ? (
                <p className="font-medium text-fg">{t(S.noContext)}</p>
              ) : (
                <ul className="space-y-3">
                  {result.retrieval.ranked.map((r, i) => (
                    <Passage key={r.id} r={r} index={i} lang={lang} />
                  ))}
                </ul>
              )}
            </Step>

            <Step n={5} title={t(S.s5)}>
              {result.ans.kind === "refusal" ? (
                <div className="rounded-[10px] border border-border-strong bg-surface-2 p-3">
                  <p className="flex items-start gap-2 font-medium text-fg">
                    <Ban aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-warn" />
                    <span className="min-w-0">
                      <span className="mono-label mr-2">{t(S.refusalTitle)}</span>
                      {result.ans.text}
                    </span>
                  </p>
                </div>
              ) : (
                <>
                  <p className="flex items-start gap-2 text-[15px] leading-relaxed text-fg">
                    <Quote aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-link" />
                    <span className="min-w-0 break-words">
                      {result.ans.parts.map((p, i) => (
                        <span key={i}>
                          {p.sentence}{" "}
                          <span className="font-mono text-xs text-link">[{p.n}]</span>{" "}
                        </span>
                      ))}
                    </span>
                  </p>
                  <div>
                    <p className="mono-label">{t(S.sources)}</p>
                    <ol className="mt-2 space-y-2">
                      {result.ans.citations.map((c) => (
                        <li key={c.n} className="min-w-0 rounded-[8px] border border-border bg-surface-2 px-3 py-2 text-[13px]">
                          <span className="font-mono text-link">[{c.n}]</span>{" "}
                          <span className="break-words text-fg">
                            {c.chunk.title} · {c.chunk.section} · v{c.chunk.version}
                          </span>
                          {c.chunk.kind === "figure" && (
                            <span className="text-fg-dim">
                              {" "}
                              · {t(S.figureWord)} · {t(S.ocrWord)}
                            </span>
                          )}
                          <span className="block break-all font-mono text-xs text-fg-dim">{c.chunk.sourceUrl}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <p className="text-xs text-fg-dim">{t(S.extractive)}</p>
                </>
              )}
              {result.ans.skippedInstructions > 0 && (
                <p className="flex items-start gap-2 text-[13px] text-warn">
                  <TriangleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                  <span className="min-w-0">
                    {result.ans.skippedInstructions}{" "}
                    {result.ans.skippedInstructions > 1 ? t(S.skippedMany) : t(S.skipped)}
                  </span>
                </p>
              )}
            </Step>

            <Step n={6} title={t(S.s6)}>
              <pre className="whitespace-pre-wrap break-all rounded-[10px] border border-border bg-console p-3 font-mono text-xs leading-relaxed text-console-fg">
                {JSON.stringify(result.audit, null, 2)}
              </pre>
              <p className="text-xs text-fg-dim">{t(S.auditNote)}</p>
            </Step>
          </ol>
        </section>
      )}
    </div>
  );
}
