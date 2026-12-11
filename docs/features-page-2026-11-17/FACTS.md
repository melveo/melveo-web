# Ověřená fakta pro stránku Funkce (17. 11. 2026)

Zdroj: `melveo-app` `origin/main` c8598f31a, `docs/product/package_benefits.md`,
`personal_free_limits`. Cesty jsou pod `Melveo/Melveo/`. Při změně funkce nebo
tarifu v aplikaci projít tenhle seznam a texty `features.*` v `src/i18n/ui.ts`.


## Aktualizace 30. 11. 2026 (build 345)

Ověřeno proti `melveo-app` `origin/main` 89cb05881. Změny proti 17. 11.:

- Ranní check-in se v aplikaci jmenuje Tempo (`MorningCheckInFlow5Axis.swift:261`). Hráč: energie, spánek, bolest s mapou těla, nálada, motivace, poznámka (193-233). Sdílení s týmem je přepínač v účtu (`AccountPermissionsView.swift:205`) a v detailu Tempa (`TempoDetailView.swift:89-111`).
- Přehled trenéra: Moje ráno, Tým dnes, K řešení po hráčích, Aktivita týmu s přidělenými tréninky (`CoachBoardToday/CoachBoardTodayView.swift:211-254`, `StaffAttentionListView.swift:17`, akce přejetím 430-514).
- Záložka Tým začíná přehledem týmu: Tempo, docházka 30 dní, dostupnost, přidělené tréninky tento týden (`Roster/TeamOverviewView.swift:75-265`); soupiska s pruhem připravenosti po dnech, čipem dostupnosti a postem (`RosterView.swift:897-995`).
- Knihovna: 10 štítků, nejvýš 3 na položku, barva i tvar (`CoachLibraryLabelService.swift:5-9,47-50`, init 770); filtr Štítky a Délka (`CoachLibraryBrowseModel.swift:174`).
- Editor tréninku: délka je součet cvičení (`SessionPlanReuse.swift:141`), karty s duplikací a vrácením (`SessionPlanEditorView.swift:361,543`), na iPadu knihovna vedle tréninku (`SessionPlanLibraryPanel.swift:5-7`); Přidělit chce jen datum Od (`CoachAssignFlowView.swift:280`). Funkce je v `training.basic` (bez tarifu).
- Živý trénink: Kreslit přes otevře nákres aktuálního cvičení na živé tabuli, knihovna se nemění (`LiveTraining/LiveTrainingPlanView.swift:13`, `LiveTrainingBoardView.swift:681`).
- Přehled hráče: Můj vývoj (zátěž, aktivity, výkonnostní profil, zápasy, cíle; `MyDevelopmentEntry.swift:5-6`), Jak začít, Minihry.
- Osobní plán sezóny zrušený (init 773), týmový plán ve fázích zůstává. Limity základu beze změny (init 590:10-11, 665:8-9).
- Přidělené tréninky jde spustit i na Apple Watch (`AssignedWatchStart.swift:5-8`).

## Na webu záměrně není

- video zápasu a klipy v App Store buildu jsou (vlastník 17. 11.,
  `project.yml:275-279` zapíná session video v Release); na stránce Funkce je
  záměrně neukazujeme, screen videa na landingu je v pořádku. Příprava na soupeře
  na webu je, ukázaná přes rozbor soupeře (`opponent.analysis` Playbook,
  `opponent.prep` Gameplan).
- Přečti hru (jen TestFlight), Match Radar, Match Week Command Center, duel
  týmů (jen Debug), pohled rodičů, hodnocení rubrikou.
- Rozbor více zápasů (`package_benefits.md`: čeká na nový build).
- Číselné skóre připravenosti: server vrací stav, ne číslo
  (`Readiness/ReadinessOverviewCard.swift:25-30`). Na webu jen průměr
  ranního check-inu, jak ho ukazuje obrazovka.

## Slovo zdarma

Vlastník 17. 11.: na stránce nepsat zdarma ani free. Funkce základního
tarifu nemají štítek, limity se píšou jako základ a bez limitu v Playbooku.

## Nepsat (k 17. 11.)

- Sledování spánku a napojení Oura, WHOOP, Garmin, Polar Flow/AccessLink: v
  aplikaci není (`HRVWellnessContractTests.swift:22`, `ActivityImportConnector.swift:57-63`),
  jen v plánech bez termínu (`docs/planning/08_mvp_scope_and_backlog.md:71-72`).
- Hodnocení rubrikou, sekce Zápasy a Rozvoj ve výkonnostním profilu, export: jen Debug
  nebo vypnuté (`PlayerTestingContracts.swift:5-23`).
- HRV na hodinkách.

## Limity trenéra na základním tarifu (Throw-off)

30 položek knihovny (koš se počítá), 1 plán sezóny, 3 šablony týdne,
1 pokročilý report měsíčně, 10 uložených taktických tabulí, 3 úpravy přidělení
měsíčně. Přidělování programů hráčům je bez limitu
(`supabase/migrations/20261113_004_free_coach_limits.sql:5`).

## Funkce a tarif

| Funkce | Tarif na webu | Důkaz |
|---|---|---|
| Založení týmu, QR, odkaz, e-mail | Zdarma | `TeamInvites/TeamLinkSection.swift:103-176`, `TeamInviteSheet.swift:21,98` |
| Soupiska, docházka (6 stavů) | Zdarma | `Services/Account/SessionsService.swift:166-167` |
| Přehled dne, seznam bolestí (se souhlasem) | Zdarma | `CoachBoardToday/TeamTodayTile.swift:53-76`, `StaffAttention/StaffAttentionModels.swift:59-92` |
| Zátěž = RPE 1 až 10 × minuty, AU, proti vlastnímu normálu | Zdarma | `PersonalActivityLogView.swift:88,94`, `Roster/RosterModels.swift:419-430` |
| Plán sezóny | Zdarma s limitem, Playbook | `training.periodization`, `Calendar/TrainingPhaseModels.swift:3-77` |
| Knihovna | Zdarma s limitem, Playbook | `library.reuse`, `CoachLibraryModels.swift:59` |
| Živý zápas (jen házená) | Zdarma | `match.basic`, `LiveMatch/SportBoardRegistry.swift:19`, `LiveBoardSupportTypes.swift:320-352` |
| Report zápasu | Základní zdarma, pokročilý 1× měsíčně, Playbook | `report.advanced.create` |
| Živé tepy týmu | Gameplan | `team.sensors.live`, init 597 |
| Testování: vývoj a normy u trenéra | Playbook | `testing.advanced`, `team.testing.norms`, katalog init 468 |
| Zranění, OSTRC, návrat do hry | Zdarma (bez klíče tarifu) | `Injury/InjuryModels.swift:14-60`, `Ostrc/OstrcCheckInCard.swift:23` |
| Taktická tabule (jen házená) | 10 zdarma, Playbook | `board.basic`, `board.share`, `TacticBoardLibraryLive.swift:114-118` |
| Zprávy, šifrování MLS | Zdarma | `Messages/MessagesModel.swift:197-334` |
| Klima týmu, trenér vidí anonymní průměr | Zdarma | `CoachTeamFit/TeamClimatePresentation.swift:3-20`, `TeamPulseView.swift:5-7` |
| Preference komunikace, dlaždice u trenéra | Zdarma | `CommunicationPreferencesView.swift`, `CoachTeamMapComponents.swift:105` |
| Kopie do knihovny kolegy (jen trenér ze společného týmu, Pro tebe, přijmout nebo odmítnout); staré sdílení kolekcí e-mailem zrušené | Bez tarifu | init 771:1-26, `Services/CoachLibrary/CoachLibraryShareService.swift:102-125` |
| Ranní check-in, mapa těla, přepínač sdílení | Zdarma | `MorningCheckInFlow5Axis.swift:40-46,254-324`, `AccountPermissionsView.swift:187-196` |
| Ranní HRV jen automaticky: noc z Apple Zdraví nebo ranní záznam z libovolného hrudního pásu (Polar i standardní BLE), proti vlastní normě; ruční měření zrušené | Zdarma | init 772:3-14, `MorningHRVRow.swift:3-83`, `CompositeHeartRateBleService.swift:5-7` |
| Focus Check a Sedmičky v dlaždici Minihry | Zdarma | `PersonalHome/PersonalHomeView.swift:927-941` |
| Grafy hráče nad 30 dní | Momentum | `personal.trends.advanced` |
| Report hráče ze zápasu (bez dat spoluhráčů) | Zdarma | `PlayerMatchReport/PlayerMatchReportView.swift:5-8` |
| Tepové zóny Easy / Pro | Zdarma / Momentum | `zones.pro.edit` |
| Výsledky testů / vývoj / normy | Zdarma / Momentum / MVP | `testing.read`, `personal.testing.norms` |
| Vlastní program z katalogu | MVP (od trenéra zdarma) | `personal.programs` |
| Výkonnostní profil: radar 0 až 100 ze 7 oblastí testů, referenční rozsahy (ne percentil), poslední výsledek a rekord | Zdarma | `PlayerTestingProfileSections.swift:5-7`, `PlayerTestingAreaRadar.swift:3,16,66-76`, `project.yml:196` |
| Profil: graf vývoje, srovnání s loňskem, verdikt proti typické chybě testu | Momentum | `personal.trends.advanced`, `PlayerTestingResultsSurface.swift:80-91`, `PlayerTestingTrendViews.swift:4-23,303-337` |
| Normy pro věk (24 norem, 4 testy) | MVP (hráč), Playbook (trenér) | `personal.testing.norms`, `team.testing.norms`, `20261104_018_testing_norms_mvp.sql:139-163` |
| Cíle (stav 10. 12., melveo-app#3594): cíl jedním řádkem, kroky jako checklist, volitelně propojení s testem (cílová hodnota a termín), sdílení s trenérem a jeho komentáře; společný limit 1 aktivní v základu, 3 s Momentum, 5 s MVP | Zdarma s limitem, víc s Momentum a MVP | `personal.goals`, `Features/Goals/Goals.swift`, `GoalTestLink.swift`, `entitlements.md` Aktivní cíle hráče, `20261209_966_player_goals.sql` (canShare podle souhlasu, ne tarifu) |
| Sedmičky (minihra) | Zdarma | `SevenMeters/SevenMeterModels.swift:21-82` |
| Apple Watch: vlastní trénink s tepem | Zdarma | `MelveoWatch/WatchWorkout.swift:7-71` |
| Docházka: potvrzení, znovu otevření, hráči vidí změny po novém potvrzení | Zdarma | `Sessions/SessionDetailView.swift:705-792` |
| Taktická tabule: kroky, Přehrát, rozestavení obrany a útoku, půlka nebo celé hřiště | 10 zdarma, Playbook | `TacticsBoard/TacticBoardEditorView.swift:233-241,767-810`, `TacticsBoard/TacticBoardLineUpPicker.swift` |
| Report hráče: statistiky, mapa střelby nebo zákroků, tep, akce podle hracího času | Zdarma | `PlayerMatchReport/PlayerMatchReportView.swift:139-150,219-224,282,383-397` |
| Z reportu hráče odkaz na report zápasu; trenér ho potvrdí pro hráče, do té doby předběžný; rozpad výkonu útok, obrana, brankář | Zdarma | `PlayerMatchReportView.swift:45-50`, `MatchReport/MatchReportWorkspaceView.swift:1497-1517,2700-2714` |
| Focus Check: 8 pokusů proti vlastnímu normálu | Zdarma | `PersonalHome/FocusCheckSheet.swift:5-10,57` |
| Sedmičky: brankář se učí podle posledních střel, hodnosti podle série, rekord | Zdarma | `SevenMeters/SevenMeterKeeperLevel.swift:19`, `SevenMeters/SevenMeterCopy.swift:26-54` |

## Obrazovky

`public/images/features/{cs,en}/`, každý jazyk zvlášť. Stav k 17. 11. 2026:

- Přefoceno na main 17. 11. (obě jazykové verze, HC Melveo, lokální stack
  `melveo_shots`): coach-today, needs-attention, roster-readiness,
  player-wellness. Data: `melveo-branding/social-kit/app-shots-kit/step-by-step/seed_wellness_pain_hcmelveo.sql`.
- Česky přefoceno 17. 11., anglicky ze série 01 až 04: team-invite, team-qr,
  season-phases, season-weeks, library-grid, library-assign. Pro české snímky
  byly názvy fází a cvičení dočasně přeloženy v lokální DB a pak vráceny.
- Zatím ze sad z 29. 10. a 2. 11., v obou složkách stejný anglický soubor:
  checkin-mood, checkin-bodymap, player-home, player-tempo, perf-profile, load-top,
  load-activity, player-rtp, climate-pulse, player-comms, live-hr, match-court,
  match-recent, report-court, report-goal, coach-tests, injury-card,
  injury-ostrc, opponent-prep. Potřebují přihlášení hráčky, zápas s událostmi,
  zranění, testy a živé tepy na stacku.

- Přefoceno 30. 11. na main `23321486b` v obou jazycích (demo tým na lokálním
  stacku, #45 a #46): checkin-bodymap, player-rtp, climate-pulse, player-comms,
  coach-tests, injury-card, injury-ostrc, match-court, report-court,
  report-goal, opponent-prep, attendance, minigames, player-match-report,
  anglicky editor-cards. Taktická tabule jen česky: anglické UI má české
  zkratky postů (`TacticBoardEditorScreen.swift:81`), anglicky zůstává karta.
- Nepřefoceno: live-hr (lokálně jen ukázkové tepy z Debug), match-recent
  (čipy brankáře zkrácené na G…), zprávy (lokálně nejde spustit šifrování),
  živý trénink s nákresem (nákres jen u běžícího cvičení). Zůstávají
  starší snímky nebo karty bez obrázku.

Bez videa a bez známých vad aplikace (soupiska je oříznutá pod hlavičkou kvůli
překryvu nadpisu a čipu týmu).
