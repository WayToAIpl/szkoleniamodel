import React, { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Search, Sparkles, Layers, ArrowRight, Plus, X } from "lucide-react";

// ----------------------
// DATA MODEL
// ----------------------
const DATA = {
  paths: [
    { name: "Kreatywność", id: "kreatywnosc", desc: "Treści, grafika, wideo, mini‑apki: od idei do prototypu.", modules: ["M01", "M02", "M03", "M04"] },
    { name: "Automatyzacja", id: "automatyzacja", desc: "Integracje, RPA, BI i agenci: od klików do przepływów.", modules: ["M05", "M06", "M07", "M08"] },
    { name: "Decyzje", id: "decyzje", desc: "Research, materiały firmowe, multimodal i rozwiązania agentowe.", modules: ["M09", "M10", "M11", "M12"] },
  ],
  modules: {
    // --- KREATYWNOŚĆ ---
    M01: {
      code: "M01",
      category: "Kreatywność",
      name: "Treści operacyjne i komunikacja",
      summary: "SOP, maile, briefy i działania zespołu bez tarcia.",
      trainings: [
        {
          title: "SOP, maile i briefy w 30 minut (podstawy)",
          level: "L1",
          uses: [
            "Gotowy SOP przezbrojenia linii (cel/zakres/PPE/kroki/kontrola/metryki)",
            "Szablon maila do sieci handlowej z CTA",
            "Brief oferty nowej etykiety (3 korzyści, parametry, warunki testu)",
            "Biblioteka 10 promptów do codziennej komunikacji",
          ],
          tools: ["ChatGPT GPT‑4o", "Notion AI"],
          agenda: [
            { title: "Start i cele warsztatu", mins: 5, bullets: ["Mapa zadań menedżera CPG", "kiedy używać AI vs. kiedy nie"] },
            { title: "Prompt wzorcowy i kontekst branżowy", mins: 10, bullets: ["format CRISP (Cel–Ramy–Informacje–Styl–Produkt)", "dane z CPG Packaging: SKU, OEE, reklamacje"] },
            { title: "Generator SOP w ChatGPT", mins: 15, bullets: ["sekcje: Zakres, PPE, Kroki, Kontrola, KPI", "wersja skrócona i pełna", "checklista drukowalna"] },
            { title: "Maile i briefy", mins: 10, bullets: ["mail do sieci: prośba o półkę testową", "brief etykiety – 3 warianty claimów"] },
            { title: "Notion AI – Action Items", mins: 5, bullets: ["podsumowania + lista zadań z notatek"] },
            { title: "Pakiet na wynos", mins: 5, bullets: ["szablony promptów, SOP i maili"] },
          ],
        },
        {
          title: "Głos marki i iteracje (zaawansowane)",
          level: "L2",
          uses: [
            "Guide tone‑of‑voice i szablony Notion",
            "Skrócenie czasu pisania o 30–60% dzięki iteracjom i checklistom",
          ],
          tools: ["ChatGPT GPT‑4o", "Notion AI"],
          agenda: [
            { title: "Definicja głosu marki", mins: 7, bullets: ["atrybuty: ekspercki, zrozumiały, pro‑eko", "przykłady dobrych/złych zdań"] },
            { title: "Biblioteka promptów i style guide", mins: 10, bullets: ["system prompt dla ChatGPT", "szablon Notion do udostępniania"] },
            { title: "Iteracje z kryteriami jakości", mins: 12, bullets: ["metryki: zwięzłość, zgodność prawna, ton", "pętle: draft → ocena → poprawki"] },
            { title: "Automatyzacje w Notion", mins: 10, bullets: ["przyciski generujące brief/mail", "statusy i akceptacje"] },
            { title: "Ryzyka i bezpieczeństwo", mins: 6, bullets: ["PII, NDA, dane klienta", "Enterprise vs. personal"] },
            { title: "Q&A i checklisty", mins: 5, bullets: ["wdrożenie w zespole"] },
          ],
        },
      ],
    },
    M02: {
      code: "M02",
      category: "Kreatywność",
      name: "Koncepcje graficzne opakowań",
      summary: "Warianty etykiet i spójne packshoty w tempie sprintu.",
      trainings: [
        {
          title: "Warianty etykiet i mock‑upy (podstawy)",
          level: "L1",
          uses: [
            "2–4 warianty frontu etykiety + mock‑up packshota",
            "Karta decyzji dla marketingu (czytelność, kolory, claimy)",
          ],
          tools: ["Gemini Nano Banana", "ChatGPT 4o Images"],
          agenda: [
            { title: "Start i przygotowanie briefu", mins: 5, bullets: ["cele, ograniczenia techniczne druku"] },
            { title: "Projekt etykiety z wytycznymi prawymi", mins: 12, bullets: ["skład, piktogramy recyklingu", "claimy i czytelność"] },
            { title: "Mock‑up packshot", mins: 10, bullets: ["światło/tło", "perspektywa półkowa"] },
            { title: "Karta decyzji dla marketingu", mins: 10, bullets: ["czytelność, kolory, CTA", "prototypy A/B"] },
            { title: "Batch wariantów", mins: 8, bullets: ["kolor/claim/pojemność"] },
            { title: "Export i naming", mins: 5, bullets: ["konwencja plików, foldery"] },
          ],
        },
        {
          title: "Spójność packshotów i serie wariantów (zaawansowane)",
          level: "L2",
          uses: [
            "Komplet wariantów eco/pro/limited pod kampanię i przetargi",
            "Pipeline eksportu do decków/social (nazewnictwo, arkusz wariantów)",
          ],
          tools: ["Gemini (zaaw.)", "ChatGPT 4o Images"],
          agenda: [
            { title: "Consistency setup", mins: 6, bullets: ["referencje wyglądu", "seed/style"] },
            { title: "Style i persona opakowania", mins: 14, bullets: ["eco vs. premium", "wytyczne CI"] },
            { title: "Seria wariantów i pakiet eksportów", mins: 12, bullets: ["rozmiary, kolory, claims"] },
            { title: "Pipeline do decków/social", mins: 8, bullets: ["siatki, podpisy, metadane"] },
            { title: "Checklista druku", mins: 5, bullets: ["spady, profile kolorów"] },
            { title: "Retrospekcja", mins: 5, bullets: ["co usprawnić"] },
          ],
        },
      ],
    },
    M03: {
      code: "M03",
      category: "Kreatywność",
      name: "Krótkie wideo i awatary marki",
      summary: "Teasery 8 s i rzecznik marki zgodny z brand bookiem.",
      trainings: [
        {
          title: "Teaser 8 s z lektorem – od promptu do publikacji",
          level: "L1",
          uses: [
            "Gotowy teaser produktu (pion/poziom) z logo/claimem i ścieżką audio",
            "Plik gotowy do LinkedIn/Shorts i intro na targi",
          ],
          tools: ["Veo 3", "Veo 3 Fast"],
          agenda: [
            { title: "Formaty i ograniczenia", mins: 6, bullets: ["pion/poziom, 8 s", "brand assets"] },
            { title: "Prompt na scenariusz i storyboard", mins: 12, bullets: ["ujęcia, CTA, lektor"] },
            { title: "Generacja Veo 3 / Fast", mins: 12, bullets: ["podgląd i poprawki"] },
            { title: "Audio, napisy, logo", mins: 10, bullets: ["synchronizacja, polski/EN"] },
            { title: "Eksport i formaty", mins: 5, bullets: ["Shorts/LinkedIn"] },
            { title: "Publikacja i tracking", mins: 5, bullets: ["UTM, miniatura"] },
          ],
        },
        {
          title: "Tworzenie awatarów marki (on‑brand spokesperson)",
          level: "L2",
          uses: [
            "Awatar marki w wielu językach (prezentacje produktu/nowości)",
            "Zestaw promptów scenariuszowych (skrypt, kadry, CTA) + wytyczne brandowe",
          ],
          tools: ["HeyGen", "Synthesia", "Runway"],
          agenda: [
            { title: "Dobór wizerunku i zgody", mins: 8, bullets: ["prawa do wizerunku", "brand book"] },
            { title: "Skrypt i storyboard", mins: 12, bullets: ["hook, korzyść, CTA"] },
            { title: "Synteza mowy wielojęzycznej", mins: 10, bullets: ["PL/EN/DE", "synchronizacja ust"] },
            { title: "Batch i kompozycja", mins: 10, bullets: ["seria filmów produktowych"] },
            { title: "Compliance i ryzyka", mins: 5, bullets: ["wytyczne prawne"] },
            { title: "Handoff do marketingu", mins: 5, bullets: ["naming i repozytorium"] },
          ],
        },
      ],
    },
    M04: {
      code: "M04",
      category: "Kreatywność",
      name: "Mini‑aplikacje bez kodu",
      summary: "Od formularzy jakości do skalowalnych MVP z uprawnieniami.",
      trainings: [
        {
          title: "Formularze jakości i rejestr usterek (podstawy)",
          level: "L1",
          uses: [
            "Aplikacja MVP do pilotażu (inspekcje QC + zgłoszenia)",
            "Eksport do CSV/Sheets i szybkie wdrożenie na hali",
          ],
          tools: ["Lovable", "Power Apps", "AppSheet"],
          agenda: [
            { title: "Case i makieta", mins: 8, bullets: ["formularz QC", "schemat danych"] },
            { title: "Builder (Lovable/Power Apps)", mins: 12, bullets: ["widoki, pola, walidacje"] },
            { title: "Workflow zgłoszeń", mins: 10, bullets: ["statusy i przypisania"] },
            { title: "Integracja z Sheets", mins: 10, bullets: ["eksport/import, raport"] },
            { title: "Testy na danych demo", mins: 5, bullets: ["scenariusze błędów"] },
            { title: "Publikacja MVP", mins: 5, bullets: ["udostępnienie pilotom"] },
          ],
        },
        {
          title: "Workflow, uprawnienia i audyt (zaawansowane)",
          level: "L2",
          uses: [
            "MVP produkcyjne: role, walidacje, powiadomienia, obieg akceptacji",
            "Dziennik zmian i audyt, krótszy czas reakcji",
          ],
          tools: ["Power Apps", "AppSheet", "Lovable"],
          agenda: [
            { title: "Role i RLS w aplikacji", mins: 8, bullets: ["uprawnienia per dział"] },
            { title: "Zaawansowane walidacje i workflow", mins: 12, bullets: ["akceptacje, SLA"] },
            { title: "Powiadomienia i eskalacje", mins: 10, bullets: ["mail/Teams, webhooks"] },
            { title: "Audyt i dziennik zmian", mins: 10, bullets: ["ślad audytowy"] },
            { title: "Backup i wersjonowanie", mins: 5, bullets: ["export/import"] },
            { title: "Roadmapa", mins: 5, bullets: ["kolejny sprint"] },
          ],
        },
        {
          title: "Skalowanie i integracje (eksperckie)",
          level: "L3",
          uses: [
            "Integracja z ERP/WMS/Sheets/Teams, wersjonowanie i bezpieczeństwo",
            "Monitoring wykorzystania i stabilność przy wzroście",
          ],
          tools: ["Power Apps (connectors)", "AppSheet (automations)", "n8n"],
          agenda: [
            { title: "Architektura integracji", mins: 8, bullets: ["connectors, API"] },
            { title: "ERP/WMS – praktyczna integracja", mins: 12, bullets: ["przykład zamówień"] },
            { title: "n8n jako router zdarzeń", mins: 10, bullets: ["webhook → przetwarzanie"] },
            { title: "Wersjonowanie i release", mins: 10, bullets: ["dev/test/prod"] },
            { title: "Monitoring i SLO", mins: 5, bullets: ["metryki użycia"] },
            { title: "Bezpieczeństwo", mins: 5, bullets: ["sekrety i audyt"] },
          ],
        },
      ],
    },

    // --- AUTOMATYZACJA ---
    M05: {
      code: "M05",
      category: "Automatyzacja",
      name: "Automatyzacje bez klikania (n8n)",
      summary: "Integracje, agenci i hiperautomatyzacja end‑to‑end.",
      trainings: [
        {
          title: "Integracje i ETL w praktyce (podstawy)",
          level: "L1",
          uses: [
            "Aktualizacja cenników dostawców → normalizacja → arkusz",
            "Alert odchyłek cenowych (>5%) do e‑mail/Slack",
          ],
          tools: ["n8n", "Google Sheets", "Slack/SMTP"],
          agenda: [
            { title: "n8n w pigułce", mins: 6, bullets: ["nodes, trigger, webhook"] },
            { title: "ETL: pobierz → przekształć → ładuj", mins: 12, bullets: ["CSV/HTTP → mapowanie"] },
            { title: "Alerty i warunki", mins: 10, bullets: [">5% odchyłki → e‑mail/Slack"] },
            { title: "Obsługa błędów", mins: 10, bullets: ["try/catch, retry, timeout"] },
            { title: "Publikacja i harmonogram", mins: 7, bullets: ["cron, secrets"] },
            { title: "Dalsze kroki", mins: 5, bullets: ["refaktoryzacja i test"] },
          ],
        },
        {
          title: "AI w przepływach i odporność (zaawansowane)",
          level: "L2",
          uses: [
            "Auto‑tagowanie korespondencji i ekstrakcja danych z PDF",
            "Obsługa wyjątków, retry, secrets vault i monitoring",
          ],
          tools: ["n8n (AI nodes)", "Webhooks"],
          agenda: [
            { title: "AI nodes i modele", mins: 8, bullets: ["kluczowe parametry"] },
            { title: "Ekstrakcja z PDF (OCR)", mins: 12, bullets: ["invoices/claims"] },
            { title: "Retry i circuit breaker", mins: 10, bullets: ["odporność na błędy"] },
            { title: "Secrets i konfiguracje", mins: 10, bullets: ["vault, env"] },
            { title: "Monitoring i alerty", mins: 5, bullets: ["health checks"] },
            { title: "Retrospekcja", mins: 5, bullets: ["co poprawić"] },
          ],
        },
        {
          title: "Agenci w n8n (agentic automations)",
          level: "L3",
          uses: [
            "Agent LLM z pamięcią i narzędziami (wyszukiwarka/arkusz/e‑mail)",
            "Przykład: asystent logistyki (lead‑time → CSV + podsumowanie)",
          ],
          tools: ["n8n LLM/Memory/Tools", "ChatGPT/Perplexity API", "Sheets"],
          agenda: [
            { title: "Projekt agenta i pamięci", mins: 6, bullets: ["context, tools, memory"] },
            { title: "Łączenie narzędzi", mins: 14, bullets: ["search → sheet → mail"] },
            { title: "Przykład logistyczny", mins: 12, bullets: ["lead‑time raport"] },
            { title: "Testy i ocena", mins: 10, bullets: ["benchmarks, feedback"] },
            { title: "Dystrybucja", mins: 5, bullets: ["udostępnianie zespołowi"] },
            { title: "Notatki", mins: 3, bullets: ["granice i etyka"] },
          ],
        },
        {
          title: "Hiperautomatyzacja end‑to‑end",
          level: "L4",
          uses: [
            "RFQ → pobranie ofert → zapis → analiza → alert do kupca → draft maila",
            "Orkiestracja wielu narzędzi i zespołów",
          ],
          tools: ["n8n", "UiPath", "Power BI", "Notion"],
          agenda: [
            { title: "Orkiestracja E2E", mins: 6, bullets: ["event‑driven"] },
            { title: "Pipeline RFQ", mins: 12, bullets: ["porównanie, scoring"] },
            { title: "Analizy i wizualizacja", mins: 12, bullets: ["Power BI feed"] },
            { title: "Integracja RPA/BI/Collab", mins: 10, bullets: ["UiPath + BI + Notion"] },
            { title: "SLA i governance", mins: 5, bullets: ["prywatność, audyt"] },
            { title: "Rollout plan", mins: 5, bullets: ["kroki wdrożenia"] },
          ],
        },
      ],
    },
    M06: {
      code: "M06",
      category: "Automatyzacja",
      name: "Robotyzacja procesów (UiPath)",
      summary: "Boty do ERP/WMS – od nagrania po REFramework.",
      trainings: [
        {
          title: "Twój pierwszy robot (podstawy)",
          level: "L1",
          uses: [
            "Bot do wprowadzania zamówień/stanów w ERP/WMS",
            "Logi, harmonogram, odporność UI",
          ],
          tools: ["UiPath Studio", "Orchestrator (basic)", "Excel/Outlook"],
          agenda: [
            { title: "Nagrywanie i selektor UI", mins: 8, bullets: ["stabilność elementów"] },
            { title: "Bot do ERP/WMS", mins: 12, bullets: ["wprowadzanie danych"] },
            { title: "Harmonogram i uruchomienia", mins: 10, bullets: ["jobs, triggers"] },
            { title: "Logi i wyjątki", mins: 10, bullets: ["try‑catch"] },
            { title: "Demo E2E", mins: 5, bullets: ["przełączenia okien"] },
            { title: "Checklista", mins: 5, bullets: ["stabilizacja botów"] },
          ],
        },
        {
          title: "Kolejki, REFramework i integracje (zaawansowane)",
          level: "L2",
          uses: [
            "Masowa obsługa faktur/reklamacji z retry i SLA",
            "Raporty dzienne do zarządu i audytowalny ślad",
          ],
          tools: ["UiPath Studio", "REFramework", "Orchestrator (adv.)", "API"],
          agenda: [
            { title: "REFramework essentials", mins: 8, bullets: ["state machine"] },
            { title: "Kolejki i SLA", mins: 12, bullets: ["retry, priorytety"] },
            { title: "Integracje API", mins: 10, bullets: ["REST/JSON"] },
            { title: "Testy E2E i mocki", mins: 10, bullets: ["stabilność"] },
            { title: "Raporty i audyt", mins: 5, bullets: ["logowanie"] },
            { title: "Utrzymanie", mins: 5, bullets: ["wersjonowanie"] },
          ],
        },
      ],
    },
    M07: {
      code: "M07",
      category: "Automatyzacja",
      name: "Raporty operacyjne (Power BI + AI)",
      summary: "KPI, 4‑5‑4, prognozy i dostęp per rola.",
      trainings: [
        {
          title: "KPI i kalendarz 4‑5‑4 (podstawy)",
          level: "L1",
          uses: [
            "Dashboard OEE, marża/SKU, reklamacje",
            "Subskrypcje i alerty e‑mail dla menedżerów",
          ],
          tools: ["Power BI Desktop/Service", "Copilot (opcjonalnie)"],
          agenda: [
            { title: "Model danych CPG", mins: 8, bullets: ["SKU, zamówienia, reklamacje"] },
            { title: "KPI i wizualizacje", mins: 12, bullets: ["OEE, marża"] },
            { title: "Kalendarz 4‑5‑4", mins: 10, bullets: ["sprzedaż detaliczna"] },
            { title: "Alerty/Subskrypcje", mins: 10, bullets: ["mail, Teams"] },
            { title: "Udostępnianie", mins: 5, bullets: ["workspace, app"] },
            { title: "Retrospekcja", mins: 5, bullets: ["co dalej"] },
          ],
        },
        {
          title: "Prognozy, ‘co‑jeśli’ i RLS (zaawansowane)",
          level: "L2",
          uses: [
            "Prognozy popytu/surowców, segmentacja klientów/SKU",
            "Kontrola dostępu (RLS) i testy uprawnień",
          ],
          tools: ["Power BI (DAX advanced, RLS)", "Integracje (Azure/ML – opcj.)"],
          agenda: [
            { title: "Prognozy i ‘co‑jeśli’", mins: 8, bullets: ["warianty, scenariusze"] },
            { title: "Zaaw. DAX/Segmentacje", mins: 12, bullets: ["klienci/SKU"] },
            { title: "RLS i role", mins: 10, bullets: ["dostęp"] },
            { title: "Łączenie z ML", mins: 10, bullets: ["Azure/AutoML (opc.)"] },
            { title: "Walidacja wyników", mins: 5, bullets: ["porównania"] },
            { title: "Plan wdrożenia", mins: 5, bullets: ["migracja"] },
          ],
        },
      ],
    },
    M08: {
      code: "M08",
      category: "Automatyzacja",
      name: "Agent ‘zrób to za mnie’ (Perplexity Labs)",
      summary: "Długie zadania: research → pliki → wykresy → notatka.",
      trainings: [
        {
          title: "Research → CSV → wykres (podstawy)",
          level: "L1",
          uses: [
            "Lista 10 dostawców (PL/DE) → CSV + wykres porównawczy",
            "Notatka wniosków dla zarządu",
          ],
          tools: ["Perplexity Labs"],
          agenda: [
            { title: "Perplexity Labs – overview", mins: 6, bullets: ["projekty, pliki"] },
            { title: "Research prompt", mins: 12, bullets: ["źródła i cytaty"] },
            { title: "Przetwarzanie do CSV", mins: 10, bullets: ["kolumny, normalizacja"] },
            { title: "Wykres w Labs", mins: 10, bullets: ["porównanie dostawców"] },
            { title: "Notatka dla zarządu", mins: 7, bullets: ["wnioski, ryzyka"] },
            { title: "Eksport", mins: 5, bullets: ["CSV/PNG"] },
          ],
        },
        {
          title: "Raporty cykliczne i integracje (zaawansowane)",
          level: "L2",
          uses: [
            "Auto‑odświeżane raporty rynkowe",
            "Feed danych do Power BI",
          ],
          tools: ["Perplexity Labs", "n8n", "Sheets"],
          agenda: [
            { title: "Szablony i harmonogramy", mins: 8, bullets: ["cron, template"] },
            { title: "Integracja z n8n", mins: 12, bullets: ["API, webhook"] },
            { title: "Zasilenie Power BI", mins: 10, bullets: ["źródła i refresh"] },
            { title: "Jakość i QA", mins: 10, bullets: ["spójność danych"] },
            { title: "Retrospekcja", mins: 5, bullets: ["wąskie gardła"] },
            { title: "Plan rozwoju", mins: 5, bullets: ["rozszerzenia"] },
          ],
        },
      ],
    },

    // --- DECYZJE ---
    M09: {
      code: "M09",
      category: "Decyzje",
      name: "Research i akcja (Perplexity + Comet)",
      summary: "Szybkie odpowiedzi ze źródłami i przejście do działania.",
      trainings: [
        {
          title: "Trendy i follow‑up (podstawy)",
          level: "L1",
          uses: [
            "Notatka trendów/regulacji z linkami do źródeł",
            "Wysłany follow‑up do 2–3 dostawców",
          ],
          tools: ["Perplexity", "Comet"],
          agenda: [
            { title: "Sztuka zadawania pytań", mins: 6, bullets: ["po polsku i EN"] },
            { title: "Trendy z przypisami", mins: 12, bullets: ["UE: recykling, bio‑opakowania"] },
            { title: "Scenariusz w Comet", mins: 10, bullets: ["wiadomości, rezerwacja"] },
            { title: "Mail i spotkanie", mins: 10, bullets: ["draft + wysyłka"] },
            { title: "Repozytorium w Notion", mins: 7, bullets: ["linki i statusy"] },
            { title: "Checklist", mins: 5, bullets: ["dobre praktyki"] },
          ],
        },
        {
          title: "RFQ i kalendarz demo (zaawansowane)",
          level: "L2",
          uses: [
            "Półautomatyczny sourcing: RFQ → porównanie → rezerwacja demo → przypomnienia",
          ],
          tools: ["Perplexity (porównania)", "Comet (scenariusze)"],
          agenda: [
            { title: "RFQ w Perplexity", mins: 6, bullets: ["struktura zapytań"] },
            { title: "Porównanie ofert", mins: 12, bullets: ["tabela różnic i ryzyk"] },
            { title: "Rezerwacje demo w Comet", mins: 10, bullets: ["kalendarium"] },
            { title: "Follow‑ups pipeline", mins: 10, bullets: ["statusy i przypomnienia"] },
            { title: "KPI w Notion/BI", mins: 7, bullets: ["lead time, conversion"] },
            { title: "Materiały na wynos", mins: 5, bullets: ["szablony"] },
          ],
        },
      ],
    },
    M10: {
      code: "M10",
      category: "Decyzje",
      name: "Materiały firmowe (NotebookLM)",
      summary: "Q&A po własnych plikach, Briefing Docs i Overviews.",
      trainings: [
        {
          title: "Q&A i Briefing Docs (podstawy)",
          level: "L1",
          uses: [
            "Streszczenie ‘Reklamacje Q2’ + plan skrócenia TTR o 20%",
            "Brief dla zarządu/obsługi z cytatami",
          ],
          tools: ["NotebookLM"],
          agenda: [
            { title: "NotebookLM – podstawy", mins: 6, bullets: ["źródła, notatki"] },
            { title: "Dodawanie plików i segmentacja", mins: 12, bullets: ["PDF, decki"] },
            { title: "Q&A z cytatami", mins: 10, bullets: ["odpowiedzi ze źródłem"] },
            { title: "Briefing Doc", mins: 10, bullets: ["sformatowane streszczenie"] },
            { title: "Polityka danych", mins: 7, bullets: ["udostępnianie"] },
            { title: "Eksport", mins: 5, bullets: ["PDF/Docs"] },
          ],
        },
        {
          title: "Overviews, porównania i fiszki (zaawansowane)",
          level: "L2",
          uses: [
            "Wideo‑skrót materiału dla zespołu",
            "Porównanie 2 ofert dostawców (różnice/ryzyka)",
            "Baza FAQ w fiszkach",
          ],
          tools: ["NotebookLM (zaaw.)"],
          agenda: [
            { title: "Overviews (wideo)", mins: 8, bullets: ["narracja slajdów"] },
            { title: "Porównanie dokumentów", mins: 12, bullets: ["różnice/ryzyka"] },
            { title: "Fiszki szkoleniowe", mins: 10, bullets: ["FAQ i onboarding"] },
            { title: "Udostępnianie i prawa", mins: 10, bullets: ["kto widzi co"] },
            { title: "Tipy eksperckie", mins: 5, bullets: ["szablony naming"] },
            { title: "Plan wdrożenia", mins: 5, bullets: ["następne kroki"] },
          ],
        },
      ],
    },
    M11: {
      code: "M11",
      category: "Decyzje",
      name: "Analiza multimodalna (ChatGPT 4o + Gemini)",
      summary: "Tekst + obraz: diagnoza, interpretacja i raport end‑to‑end.",
      trainings: [
        {
          title: "Diagnoza na zdjęciach i wykresach (podstawy)",
          level: "L1",
          uses: [
            "Szybsza diagnoza reklamacji (zdjęcia wad opakowań)",
            "Interpretacja odchyleń OEE + checklista działań",
          ],
          tools: ["ChatGPT 4o Vision", "Gemini (wizja)"],
          agenda: [
            { title: "Wprowadzenie do wizji", mins: 6, bullets: ["formaty i limity"] },
            { title: "Analiza zdjęć wad", mins: 12, bullets: ["typologia defektów"] },
            { title: "Wykresy i PDF", mins: 10, bullets: ["odchylenia OEE"] },
            { title: "Checklista działań", mins: 10, bullets: ["5 Why, Ishikawa"] },
            { title: "Raport PDF", mins: 7, bullets: ["ekspresowy szablon"] },
            { title: "Ryzyka i etyka", mins: 5, bullets: ["poufność"] },
          ],
        },
        {
          title: "Raport reklamacji end‑to‑end (zaawansowane)",
          level: "L2",
          uses: [
            "Teczka reklamacji: dowody + wnioski + działania",
            "Repozytorium wyników (Notion) i raport audytowy",
          ],
          tools: ["ChatGPT 4o", "Gemini", "Notion"],
          agenda: [
            { title: "Proces E2E", mins: 8, bullets: ["wejścia i wyjścia"] },
            { title: "Repozytorium Notion", mins: 12, bullets: ["schemat danych"] },
            { title: "Zarządzanie dowodami", mins: 10, bullets: ["zdjęcia, logi"] },
            { title: "Raport audytowy", mins: 10, bullets: ["zgodność i podpisy"] },
            { title: "Akceptacja i komunikacja", mins: 5, bullets: ["workflow"] },
            { title: "Lessons learned", mins: 5, bullets: ["ciągłe usprawnianie"] },
          ],
        },
      ],
    },
    M12: {
      code: "M12",
      category: "Decyzje",
      name: "Tworzenie rozwiązań agentowych",
      summary: "Od chatbota www po zespoły agentów (multi‑agency).",
      trainings: [
        {
          title: "Chatbot www (RAG + widget)",
          level: "L1",
          uses: [
            "Chatbot FAQ na stronie (Twoje PDF/FAQ) z logami i feedbackiem",
          ],
          tools: ["n8n", "ChatGPT/Gemini", "JS widget"],
          agenda: [
            { title: "Architektura RAG", mins: 6, bullets: ["źródła i indeks"] },
            { title: "Przygotowanie danych", mins: 12, bullets: ["czyszczenie, chunking"] },
            { title: "Indeksowanie i testy", mins: 10, bullets: ["pytania kontrolne"] },
            { title: "Widget na stronę", mins: 10, bullets: ["integracja i style"] },
            { title: "Pomiar jakości", mins: 7, bullets: ["precision/recall"] },
            { title: "Publikacja", mins: 5, bullets: ["logi i feedback"] },
          ],
        },
        {
          title: "Asystent pracy (wewnętrzny co‑pilot)",
          level: "L1",
          uses: [
            "Brief dnia, podsumowania spotkań, zadania i przypomnienia",
          ],
          tools: ["Notion + Notion AI", "Perplexity", "Comet", "n8n"],
          agenda: [
            { title: "Scenariusze co‑pilota", mins: 6, bullets: ["przegląd dnia"] },
            { title: "Integracje", mins: 12, bullets: ["Notion/Kal/Email"] },
            { title: "Prompty i akcje", mins: 10, bullets: ["szablony poleceń"] },
            { title: "Przypomnienia i follow‑up", mins: 10, bullets: ["Comet + n8n"] },
            { title: "Governance i prywatność", mins: 7, bullets: ["role, zakres"] },
            { title: "Prezentacja działania", mins: 5, bullets: ["demo"] },
          ],
        },
        {
          title: "Agent systemu pocztowego (triage e‑mail)",
          level: "L2",
          uses: [
            "Automatyczny triage: kategorie, priorytety, draft odpowiedzi",
            "Wyciąganie danych do arkusza i tygodniowe KPI",
          ],
          tools: ["n8n (IMAP/SMTP)", "ChatGPT/Gemini", "Sheets", "Power BI"],
          agenda: [
            { title: "IMAP/SMTP i etykiety", mins: 6, bullets: ["bezpieczeństwo"] },
            { title: "Klasyfikacja i ekstrakcja", mins: 12, bullets: ["LLM + regex"] },
            { title: "Drafty odpowiedzi", mins: 10, bullets: ["szablony"] },
            { title: "KPI i BI", mins: 10, bullets: ["dashboard tygodniowy"] },
            { title: "Ryzyka i wyjątki", mins: 7, bullets: ["false positives"] },
            { title: "Handoff do ludzi", mins: 5, bullets: ["kolejki"] },
          ],
        },
        {
          title: "Agenty osobiste (czas, zadania, researche)",
          level: "L2",
          uses: [
            "Zarządzanie kalendarzem i follow‑upami, przygotowanie briefów dnia",
          ],
          tools: ["Comet", "Notion", "Perplexity", "n8n"],
          agenda: [
            { title: "Plan dnia i priorytety", mins: 6, bullets: ["matryca Eisenhowera"] },
            { title: "Kalendarz i follow‑ups", mins: 12, bullets: ["auto‑rezerwacje"] },
            { title: "Notion sync", mins: 10, bullets: ["zadania i projekty"] },
            { title: "Researche w tle", mins: 10, bullets: ["Comet + Perplexity"] },
            { title: "Ochrona danych", mins: 7, bullets: ["dostępy"] },
            { title: "Podsumowanie", mins: 5, bullets: ["materiały"] },
          ],
        },
        {
          title: "Agenty głosowe real‑time",
          level: "L2",
          uses: [
            "Asystent telefoniczny/recepcyjny: umawianie demo, wiadomości głosowe",
          ],
          tools: ["ChatGPT Realtime/Gemini voice", "WebRTC/TTS/STT", "n8n"],
          agenda: [
            { title: "Realtime stack", mins: 6, bullets: ["WebRTC, STT/TTS"] },
            { title: "Prompt i handoffy", mins: 12, bullets: ["scenariusze rozmów"] },
            { title: "Synteza i rozpoznawanie mowy", mins: 10, bullets: ["PL/EN"] },
            { title: "Routing i akcje", mins: 10, bullets: ["kalendarz, CRM"] },
            { title: "Monitoring jakości", mins: 7, bullets: ["NPS, zapis rozmów"] },
            { title: "Zgodność RODO", mins: 5, bullets: ["zgody, retention"] },
          ],
        },
        {
          title: "Zespoły agentów (multi‑agency)",
          level: "L3",
          uses: [
            "Orkiestracja: research (Labs) → RPA (UiPath) → BI (Power BI) → akcje (Comet)",
            "Playbook ról, handoffów, pamięci i audytu",
          ],
          tools: ["Perplexity Labs", "UiPath", "n8n", "Power BI", "Comet", "Notion"],
          agenda: [
            { title: "Projekt ról i celów", mins: 6, bullets: ["jadeharper framework"] },
            { title: "Koordynacja i pamięć", mins: 12, bullets: ["pamięć współdzielona"] },
            { title: "Przepływ E2E", mins: 10, bullets: ["research→RPA→BI→akcja"] },
            { title: "Testy i ewaluacja", mins: 10, bullets: ["benchmarki, kryteria"] },
            { title: "Audyt i logging", mins: 7, bullets: ["compliance"] },
            { title: "Roadmap", mins: 5, bullets: ["MVP→Pilotaż→Prod"] },
          ],
        },
      ],
    },
  },
};

// Brand palette (WAY TO AI): black + gold
const gradient = "bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-400";

function useSearch(filter, activePathId) {
  const flat = useMemo(() => {
    const items = [];
    for (const code of DATA.paths.find((p) => p.id === activePathId)?.modules || []) {
      const m = DATA.modules[code];
      m.trainings.forEach((t, idx) => {
        items.push({
          code: m.code,
          module: m.name,
          category: m.category,
          summary: m.summary,
          trainingIdx: idx,
          title: t.title,
          level: t.level,
          uses: t.uses,
          tools: t.tools,
        });
      });
    }
    return items;
  }, [activePathId]);

  return useMemo(() => {
    if (!filter) return flat;
    const q = filter.toLowerCase();
    return flat.filter((x) =>
      [x.code, x.module, x.title, x.level, x.category, x.summary, ...x.uses, ...x.tools]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [flat, filter]);
}

export default function WayToAIInteractive() {
  const [activePath, setActivePath] = useState("kreatywnosc");
  const [query, setQuery] = useState("");
  const [openModule, setOpenModule] = useState(null); // code or null
  const [openTrainingIdx, setOpenTrainingIdx] = useState(0); // which training tab in dialog
  const [plan, setPlan] = useState([]); // {key, code, title, level}

  // NEW: per‑module selection of training level (L1/L2/L3…) for inline switching
  const initialSelections = useMemo(() => {
    const map = {};
    Object.keys(DATA.modules).forEach((code) => (map[code] = 0));
    return map;
  }, []);
  const [selectedIdxPerModule, setSelectedIdxPerModule] = useState(initialSelections);

  const results = useSearch(query, activePath);

  // Reset selected training when opening a different module
  useEffect(() => { setOpenTrainingIdx(0); }, [openModule]);

  const setModuleLevel = (code, idx) =>
    setSelectedIdxPerModule((s) => ({ ...s, [code]: idx }));

  const addToPlan = (code, training) => {
    const key = `${code}-${training.title}`;
    if (plan.find((p) => p.key === key)) return;
    setPlan((s) => [...s, { key, code, title: training.title, level: training.level }]);
  };

  const removeFromPlan = (key) => setPlan((s) => s.filter((p) => p.key !== key));

  const exportPlan = () => {
    const blob = new Blob([JSON.stringify(plan, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `plan_${activePath}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-black text-slate-100">
      {/* HERO */}
      <section className={`relative overflow-hidden ${gradient} pb-16 pt-8`}> 
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Logo (with graceful fallback) */}
              <img
                src="/mnt/data/Color logo with background - Copy.png"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallback = document.getElementById('w2a-fallback');
                  if (fallback) fallback.style.display = 'block';
                }}
                alt="WAY TO AI logo"
                className="h-14 w-14 rounded-full ring-2 ring-black/20 shadow-md object-contain bg-black/30"
              />
              <div id="w2a-fallback" style={{display:'none'}} className="text-2xl font-extrabold tracking-tight text-black/90">
                WAY TO AI
              </div>
            </div>
            <Badge className="bg-black/20 text-black font-semibold">Interaktywny katalog</Badge>
          </div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-3xl md:text-5xl font-bold tracking-tight mt-6 text-black">
            Polub technologię — AI w pracy menedżera
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }} className="mt-3 max-w-3xl text-black/80">
            Ścieżki: <strong>Kreatywność</strong> • <strong>Automatyzacja</strong> • <strong>Decyzje</strong>. Dodawaj szkolenia do planu i filtruj po słowach kluczowych.
          </motion.p>

          <div className="mt-6 flex flex-col md:flex-row gap-3">
            <div className="relative md:w-2/3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-black/60" />
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Szukaj modułów, szkoleń, narzędzi, zastosowań…" className="pl-9 bg-black/15 border-black/20 text-black placeholder:text-black/60" />
            </div>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="secondary" className="bg-black/20 text-black hover:bg-black/30"><Layers className="mr-2 h-4 w-4"/> Mój plan ({plan.length})</Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[380px] bg-slate-900 text-slate-100">
                <SheetHeader>
                  <SheetTitle>Mój plan szkoleń</SheetTitle>
                </SheetHeader>
                <ScrollArea className="h-[70vh] pr-2 mt-4">
                  {plan.length === 0 && <p className="text-slate-400">Nie dodano jeszcze żadnego szkolenia.</p>}
                  <ul className="space-y-3">
                    {plan.map((p) => (
                      <li key={p.key} className="rounded-xl bg-slate-800 p-3 border border-slate-700">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm font-semibold">{p.code} • {p.title}</div>
                            <Badge variant="secondary" className="mt-1">{p.level}</Badge>
                          </div>
                          <Button size="icon" variant="ghost" onClick={() => removeFromPlan(p.key)}><X className="h-4 w-4"/></Button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
                <div className="mt-4 flex gap-2">
                  <Button className="w-full" onClick={exportPlan}><ArrowRight className="mr-2 h-4 w-4"/>Eksportuj plan (JSON)</Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </section>

      {/* PATH TABS */}
      <section className="container mx-auto px-4 -mt-8">
        <TooltipProvider delayDuration={150}>
          <Tabs value={activePath} onValueChange={setActivePath} className="bg-slate-900/80 backdrop-blur rounded-3xl p-5 border border-amber-400/20">
            <TabsList className="grid grid-cols-3 w-full bg-black/30">
              {DATA.paths.map((p) => (
                <Tooltip key={p.id}>
                  <TooltipTrigger asChild>
                    <TabsTrigger
                      value={p.id}
                      className="data-[state=active]:bg-black data-[state=active]:text-amber-300 data-[state=active]:ring-2 data-[state=active]:ring-amber-400/50"
                    >
                      {p.name}
                    </TabsTrigger>
                  </TooltipTrigger>
                  <TooltipContent className="bg-black text-amber-200 border border-amber-400/30 max-w-xs">
                    {p.desc}
                  </TooltipContent>
                </Tooltip>
              ))}
            </TabsList>

            {/* Content */}
            {DATA.paths.map((p) => (
              <TabsContent key={p.id} value={p.id} className="mt-6">
                {/* Flow headline */}
                <div className="mb-4 text-sm text-amber-200/80">
                  Ścieżka: {p.modules.join(" → ")}
                </div>

                {/* 2x2 WINDOW OF 4 MODULES */}
                <div className="rounded-2xl border border-amber-400/20 bg-slate-900/70 p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {p.modules.map((code) => {
                      const m = DATA.modules[code];
                      const activeIdx = selectedIdxPerModule[code] || 0;
                      const training = m.trainings[activeIdx];
                      const levels = m.trainings.map((t) => t.level);
                      const topUses = training?.uses?.slice(0,3) || [];
                      return (
                        <motion.div key={m.code} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                          <Card className="bg-slate-900 border-slate-800 hover:border-amber-400/40 transition-colors h-full">
                            <CardHeader>
                              <CardTitle className="flex items-center justify-between text-amber-300 text-lg">
                                <span>{m.code} — {m.name}</span>
                                <div className="flex gap-1">
                                  {levels.map((lv, i) => (
                                    <Button
                                      key={lv}
                                      size="xs"
                                      variant={i === activeIdx ? "default" : "secondary"}
                                      className={i === activeIdx ? "bg-amber-400 text-black h-7" : "bg-slate-800 text-slate-200 h-7"}
                                      onClick={() => setModuleLevel(code, i)}
                                      title={`Przełącz na ${lv}`}
                                    >
                                      {lv}
                                    </Button>
                                  ))}
                                </div>
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <p className="text-xs uppercase tracking-wider text-slate-400">Aktywne szkolenie</p>
                              <div className="font-semibold text-slate-100 leading-snug">{training.title}</div>
                              <p className="mt-1 text-sm text-slate-300">{m.summary}</p>
                              <div className="mt-3">
                                <div className="text-xs uppercase tracking-wider text-slate-400 mb-1">Co wypracujemy</div>
                                <ul className="list-disc list-inside text-sm text-slate-200 space-y-1">
                                  {topUses.map((u) => (<li key={u}>{u}</li>))}
                                </ul>
                              </div>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {training.tools.slice(0,4).map((tool) => (
                                  <Badge key={tool} className="bg-slate-800 border border-slate-700 text-slate-100">{tool}</Badge>
                                ))}
                              </div>
                              <div className="mt-4 flex flex-wrap gap-2">
                                <Button size="sm" onClick={() => { setOpenModule(m.code); setOpenTrainingIdx(activeIdx); }}><Sparkles className="mr-2 h-4 w-4"/>Agenda</Button>
                                <Button size="sm" variant="secondary" onClick={() => addToPlan(m.code, training)}><Plus className="mr-2 h-4 w-4"/>Dodaj {training.level}</Button>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Search results (optional) */}
                {query && (
                  <div className="mt-8">
                    <h3 className="text-sm uppercase tracking-wider text-slate-400 mb-3">Wyniki w ścieżce „{p.name}” ({results.length})</h3>
                    <div className="space-y-2">
                      {results.map((r) => (
                        <div key={`${r.code}-${r.trainingIdx}`} className="rounded-xl bg-slate-900 border border-slate-800 p-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <div className="text-sm font-semibold text-amber-200">{r.code} — {r.module}</div>
                              <div className="text-xs text-slate-400">{r.title}</div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline">{r.level}</Badge>
                              <Button size="sm" onClick={() => { setOpenModule(r.code); setOpenTrainingIdx(r.trainingIdx); }}>Otwórz agendę</Button>
                              <Button size="sm" variant="secondary" onClick={() => addToPlan(r.code, DATA.modules[r.code].trainings[r.trainingIdx])}>Dodaj</Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </TooltipProvider>
      </section>

      {/* MODULE DIALOG WITH FULL AGENDAS */}
      <AnimatePresence>
        {openModule && (
          <Dialog open={!!openModule} onOpenChange={(v) => !v && setOpenModule(null)}>
            <DialogContent className="max-w-4xl bg-slate-900 text-slate-100 border border-amber-400/20">
              <DialogHeader>
                <DialogTitle className="flex items-center justify-between text-amber-300">
                  <span>{openModule} — {DATA.modules[openModule].name}</span>
                  <Badge className="bg-black/30 text-amber-200 border border-amber-400/30">{DATA.modules[openModule].category}</Badge>
                </DialogTitle>
              </DialogHeader>
              <Separator className="bg-amber-400/20"/>
              <div className="grid md:grid-cols-5 gap-6">
                {/* LEFT: Trainings as inner tabs */}
                <div className="md:col-span-3">
                  <Tabs value={`t${openTrainingIdx}`} onValueChange={(val) => setOpenTrainingIdx(Number(val.replace('t','')))}>
                    <TabsList className="flex flex-wrap gap-2 bg-slate-800/60">
                      {DATA.modules[openModule].trainings.map((t, i) => (
                        <TabsTrigger key={t.title} value={`t${i}`} className="data-[state=active]:bg-black data-[state=active]:text-amber-300">
                          {t.level} — {t.title}
                        </TabsTrigger>
                      ))}
                    </TabsList>

                    {DATA.modules[openModule].trainings.map((t, i) => (
                      <TabsContent key={t.title} value={`t${i}`} className="mt-4">
                        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
                          {/* FULL AGENDA */}
                          {t.agenda ? (
                            <div>
                              <h4 className="text-sm uppercase tracking-wider text-slate-400">Agenda (ok. 50′)</h4>
                              <ul className="mt-2 space-y-2">
                                {t.agenda.map((a, idx) => (
                                  <li key={idx} className="rounded-lg bg-slate-900/60 border border-slate-700 p-3">
                                    <div className="flex items-center justify-between">
                                      <div className="font-semibold text-slate-100">{a.title}</div>
                                      <Badge variant="outline" className="border-amber-400/40 text-amber-200">{a.mins}′</Badge>
                                    </div>
                                    {a.bullets && (
                                      <ul className="mt-2 list-disc list-inside text-sm text-slate-300 space-y-1">
                                        {a.bullets.map((b, bi) => (<li key={bi}>{b}</li>))}
                                      </ul>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ) : (
                            <div className="text-sm text-slate-300">Szczegółowa agenda w przygotowaniu.</div>
                          )}

                          <Separator className="my-4 bg-slate-700"/>
                          <div>
                            <div className="text-xs uppercase tracking-wider text-slate-400 mb-1">Po warsztacie otrzymasz</div>
                            <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                              {t.uses.map((u, idx) => (<li key={idx}>{u}</li>))}
                            </ul>
                          </div>

                          <div className="mt-3 flex flex-wrap gap-2">
                            {t.tools.map((tool) => (<Badge key={tool} className="bg-slate-900 border border-slate-700">{tool}</Badge>))}
                          </div>
                          <div className="mt-4 flex gap-2">
                            <Button size="sm" onClick={() => addToPlan(openModule, t)}><Plus className="mr-2 h-4 w-4"/>Dodaj do planu</Button>
                          </div>
                        </div>
                      </TabsContent>
                    ))}
                  </Tabs>
                </div>

                {/* RIGHT: Module summary */}
                <div className="md:col-span-2">
                  <h4 className="text-sm uppercase tracking-wider text-slate-400 mb-2">Opis modułu</h4>
                  <p className="text-sm text-slate-300">{DATA.modules[openModule].summary}</p>
                  <div className="mt-4">
                    <h5 className="text-xs uppercase tracking-wider text-slate-500">Ścieżka</h5>
                    <div className="mt-1 text-sm text-slate-200">
                      {DATA.paths.find((p) => p.modules.includes(openModule))?.modules.join(" → ")}
                    </div>
                  </div>
                  <div className="mt-6 rounded-xl p-3 bg-slate-800/60 border border-slate-700">
                    <div className="text-xs uppercase tracking-wider text-slate-500">Tip</div>
                    <div className="text-sm text-slate-300 mt-1">Przełączaj poziomy L1/L2/L3 w kartach modułu bez otwierania szczegółów. Pełna agenda jest w zakładkach po otwarciu.</div>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="container mx-auto px-4 py-10 text-sm text-slate-400">
        <Separator className="mb-6 bg-amber-400/20"/>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div>
            © {new Date().getFullYear()} WAY TO AI — Interaktywny katalog szkoleń
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="border-amber-400/30 text-amber-200">Kreatywność: M01→M02→M03→M04</Badge>
            <Badge variant="outline" className="border-amber-400/30 text-amber-200">Automatyzacja: M05→M06→M07→M08</Badge>
            <Badge variant="outline" className="border-amber-400/30 text-amber-200">Decyzje: M09→M10→M11→M12</Badge>
          </div>
        </div>
      </footer>
    </div>
  );
}
