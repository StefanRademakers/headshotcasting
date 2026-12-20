# Agent Handoff

Dit document is bedoeld voor een nieuwe AI agent die dit project overneemt.

## Productdoel

Deze app is een lokaal prototype voor een latere online character/casting database.

De app begon als een prompt-first casting headshot generator, maar de richting is nu breder:

1. synthetische characters genereren
2. visuele morphology keys opslaan
3. prompts en negative prompts bouwen
4. rendered images koppelen aan de exacte keys waarmee ze gemaakt zijn
5. bestaande images later via een visual-language task omzetten naar dezelfde canonical keys
6. characters browsen/filteren
7. vanuit een bestaand character controlled variants genereren met slight deviation

Het einddoel is niet alleen een promptlijst, maar een herbruikbare character library.

## Belangrijkste Concepten

### Generated character

Een volledig gegenereerd `GeneratedPerson` record met identity/context, `visual` keys, prompt, negative prompt en later image assets.

### Extracted morphology

Een import-output van een visual-language model:

- JSON only
- `schema_version`
- image quality metadata
- per field `{ value, confidence }`
- `unknown` voor velden die niet zichtbaar genoeg zijn
- uncertainty notes

Deze output wordt nu al geparsed, gevalideerd en genormaliseerd in `Import JSON`.

Belangrijk: imported morphology is strict extraction based. Een onbekend of ontbrekend veld betekent `niet gebruiken in de prompt`, niet `random aanvullen`.

### Canonical visual keys

De centrale taxonomie van alle visuele velden. Generator, field data view, VL system prompt, parser, filters en promptbuilder moeten uiteindelijk uit dezelfde registry gevoed worden.

Dit bestaat nog niet als aparte registry. Nu zitten de waarden verspreid over:

- `src/data/options.ts`
- `src/data/regions.ts`
- `src/lib/phrases.ts`
- `src/types.ts`
- `src/App.tsx` field-data registry

Een belangrijke volgende stap is dit centraliseren.

## Belangrijkste Bestanden

- `src/App.tsx`
  UI, filters, single generation, batch generation, copy flow en `Field data` view.
- `src/lib/generator.ts`
  Hoofdgenerator en weighted sampling.
- `src/lib/promptBuilder.ts`
  Zet `GeneratedPerson` om naar prompt en negative prompt. Heeft nu twee praktische modi: volledige prompt voor generated persons, en field-selective prompt voor imported JSON via `includeOnlyFields`.
- `src/lib/phrases.ts`
  Interne keys naar prompttaal. Nog fragiel omdat het een grote gedeelde map is.
- `src/data/options.ts`
  Niet-regio-specifieke data/gewichten, inclusief veel morphology assen.
- `src/data/regions.ts`
  Region-weighted visual maps.
- `src/types.ts`
  Shared datamodel.

## Huidige UI

De gebruiker kan nu:

- `region profile` kiezen
- `age group` kiezen
- `gender presentation` kiezen
- `campaign type` kiezen
- een single person genereren
- een batch prompt list genereren
- generated JSON/prompt kopieren
- via `Field data` alle velden en mogelijke waarden inspecteren
- via `VL prompt` een dynamische visual-language extraction prompt kopieren
- in `VL prompt` kiezen tussen presets: `Core face + hair`, `Portrait style`, `Lighting/rendering` en `Full character`
- via `Import JSON` extraction JSON plakken, tolerant parsen, normaliseren, age/origin metadata instellen en een prompt-preview genereren

## Huidige Importregels

De import-route is bewust strenger dan de generator-route.

- De importer mag geen willekeurige visible details, accessoires, expression, pose, lighting of morphology uit de random base person laten lekken.
- Alleen velden die succesvol uit de VLM JSON zijn toegepast, mogen in de imported prompt verschijnen.
- Ontbrekende velden en `unknown` velden worden weggelaten uit prompt generation.
- De VLM prompt instrueert expliciet: vul velden niet in om de JSON compleet te maken; liever `unknown` met lage confidence dan gokken.
- Core morphology wordt ook per veld opgebouwd. Dus als alleen `skin_tone`, `eye_color` en `hairline` bekend zijn, worden alleen die velden genoemd.
- Handmatige import-controls voor age, age group, gender presentation, country/origin en region profile mogen de prompt metadata aanvullen, maar mogen geen visuele traits verzinnen.
- `Full character` extraction mag zichtbare details zoals piercings, jewelry, scars en distinctive features aanleveren. Als ze niet in de JSON staan, worden ze niet genoemd.

Dit is belangrijk voor likeness: een incompleet maar correct prompt is beter dan een compleet prompt met verzonnen details.

## Toekomstige Views

### Character browser

Moet later prerendered characters tonen met hun gekoppelde image(s) en generation/import keys.

Benodigde filters:

- age group
- gender presentation
- campaign type
- region profile
- face shape
- head shape
- eye shape / color
- nose / mouth / brow keys
- hair style / hair color / hairline
- facial fullness / visible body build
- freckles / scars / tattoos / eyewear
- source: generated/imported/manual

### Character detail

Moet later tonen:

- linked rendered images
- canonical visual keys
- extraction confidence per field
- prompt en negative prompt
- raw extraction JSON indien imported
- variant history
- actions zoals `generate slight variation`, `copy prompt`, `rerender`, `edit keys`

### Visual extraction/import

Moet later:

1. een image accepteren
2. de VL system prompt genereren uit canonical schema
3. JSON output ontvangen
4. parse/validate/normalize uitvoeren
5. een `CharacterRecord` aanmaken of bijwerken

De extractie moet conceptueel gescheiden blijven in lagen:

- `core face + hair`: objective morphology, skin/aging, hair/grooming/facial hair
- `portrait style`: presence, gaze intensity, expression detail, framing, casting style
- `lighting/rendering`: background, lighting setup, rendering and skin-detail style

Deze lagen zijn nu al als VLM presets aanwezig en moeten later ook afzonderlijk importeerbaar, filterbaar en overschrijfbaar blijven.

Huidige VLM presets:

- `Core face + hair`: facial morphology, skin/aging, hair/grooming/facial hair
- `Portrait style`: presence, gaze, expression details, pose, framing
- `Lighting/rendering`: background, lighting setup, rendering style plus image quality
- `Full character`: alle bovenstaande plus visible details

## Belangrijke Regels

- Region/culture beinvloedt kansen, nooit harde stereotypes.
- Demografische velden mogen niet automatisch traits sturen waar geen goede visuele/logische reden voor is.
- Expressions, pose, jewelry, piercings en tattoos moeten niet primair door leeftijd/gender/regio gestuurd worden.
- Age mag aging sturen.
- Age/gender mag hairline/kaalheid en hairstyle compatibility sturen.
- Region mag broad visual probability maps sturen.
- Voor imported images: liever `unknown` dan gokken.
- Voor imported prompts: gebruik alleen expliciet toegepaste VLM velden; geen random fallback uit generated data.
- Elke imported field moet confidence kunnen dragen.
- Skin tone en eye color zijn identity-critical. Niet lichter maken, niet brown eyes naar hazel/green schuiven door reflecties.
- Hair identity is identity-critical. Scalp-braided rows moeten als cornrows/cornrow-arrangement worden vastgelegd, niet als los lang haar.
- Images moeten gekoppeld blijven aan de keys waarmee ze gegenereerd of geimporteerd zijn.
- Variants moeten parent/lineage bewaren.

## Huidige Visual Scope

De `visual` sectie is inmiddels breed:

- face/head: `face_shape`, `head_shape`, `forehead_height`
- eyes/brows: `eye_color`, `eye_shape`, `eye_size`, `eye_spacing`, `canthal_tilt`, `under_eye_detail`, `eyelid_type`, `eyebrow_style`, `eyebrow_thickness`, `eyebrow_arch`, `eyebrow_length`, `eyebrow_separation`, `eyebrow_density`, `eyebrow_position`, `brow_ridge_prominence`
- nose/mouth: `nose_size`, `nose_length`, `nose_profile`, `nose_bridge_width`, `nose_tip_shape`, `nostril_width`, `nostril_visibility`, `mouth_width`, `mouth_shape`, `lip_fullness`, `upper_lip_fullness`, `lower_lip_fullness`, `lip_projection`, `upper_to_lower_lip_ratio`, `cupid_bow_definition`, `philtrum_length`
- facial structure: `facial_fullness`, `visible_body_build`, `cheek_fullness`, `cheekbone_height`, `cheekbone_prominence`, `cheekbone_width`, `jaw_shape`, `jaw_width`, `jaw_angle`, `jaw_definition`, `mandible_prominence`, `chin_shape`, `neck_width`, `shoulder_frame`
- skin/aging: `skin_tone`, `skin_undertone`, `skin_texture`, `wrinkle_level`, `crow_feet`, `nasolabial_folds`, `pore_visibility`
- marks/details: `freckle_pattern`, `visible_scars`, `distinctive_features`, `tattoos`, `piercings`, `jewelry`, `eyewear`
- hair/grooming: `hair_color`, `hair_type`, `hair_length`, `hair_volume`, `hair_arrangement`, `hairstyle`, `hairstyle_presentation`, `hair_parting`, `hair_finish`, `hairline`, `facial_hair`
- expression/pose/style: `expression`, `presence_vibe`, `gaze_intensity`, `mouth_expression_detail`, `brow_expression_detail`, `portrait_framing`, `casting_style`, `gaze_direction`, `head_pose`
- lighting/rendering: `background_style`, `lighting_style`, `rendering_style`

Recent toegevoegde/fixwaardige keys:

- cornrows/scalp braids: `straight_back_cornrows`, `cornrows_pulled_back`, `cornrows_arrangement`
- eye color canonical import: `brown_eyes`, `gray_eyes`
- lighting/rendering layer: `background_style`, `lighting_style`, `rendering_style`

## Bekende Risico's

### `phrases.ts`

Nog steeds een groot gedeeld object. Dit is fragiel door key-collisions zoals `medium`, `long`, `full`, `dark_brown`.

Gewenste richting:

- domeinspecifieke phrase maps
- of een canonical field registry met prompt labels per value

### Alias normalisatie

Oude/import schemas kunnen waarden bevatten zoals:

- `almond`
- `round`
- `medium`
- `none_visible`
- `brown`
- `gray`
- `cornrows`
- `braided_rows`
- `slight_mouth_corner_asymmetry` in het verkeerde field

Terwijl de app canonical keys gebruikt of gaat gebruiken zoals:

- `almond_eyes`
- `round_eyes`
- `medium_size`
- `brown_eyes`
- `gray_eyes`
- `straight_back_cornrows`
- `asymmetrical_mouth_shape`
- lege arrays voor geen zichtbare details

Er is nu al beperkte alias-normalisatie in `src/App.tsx`, maar dit hoort uiteindelijk in de canonical registry.

### Import Contamination

De importer gebruikt nog steeds een generated base person als technische basis voor het object, maar imported prompt generation mag die base alleen gebruiken als data-container.

Risico: als nieuwe promptregels later direct `person.visual.some_field` gebruiken zonder `includeOnlyFields`, kunnen random generated waarden opnieuw in imported prompts lekken.

Regel: elke nieuwe promptregel in `src/lib/promptBuilder.ts` moet via `includeField`, `phraseIfIncluded`, of `sentenceFromParts` lopen als het veld imported kan zijn.

### Prompt lengte

De visual schema wordt steeds rijker. Niet elk descriptorveld moet altijd in de final prompt. De promptbuilder moet uiteindelijk slim selecteren welke details relevant zijn.

Voor imported prompts is dit al strenger: velden die niet uit de VLM JSON kwamen worden weggelaten. Voor generated prompts wordt nog steeds een compleet profiel beschreven.

### Buildstatus

Gebruik `npx vite build` als snelle sanity check. `npm run build` kan nog falen door bestaande TypeScript setup issues.

## Aanbevolen Volgende Stappen

1. Maak `src/schema/visualFields.ts` als canonical registry.
2. Laat `Field data` uit die registry renderen.
3. Genereer de visual-language system prompt uit die registry.
4. Verplaats import alias-normalisatie en confidence/unknown handling naar die registry.
5. Maak in de import-preview zichtbaar welke velden applied, ignored, unknown en omitted zijn.
6. Split `phrases.ts` of koppel prompt labels per field/value aan de registry.
7. Voeg tests toe voor import contamination: geen freckles/tooth/jewelry/piercings als ze niet in VLM JSON staan.
8. Ontwerp `CharacterRecord`, `CharacterImage` en variant lineage types.
9. Bouw later de character browser/filter view.
