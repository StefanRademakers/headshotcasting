# Updates

Wijzigingen in volgorde om de variatie te vergroten:

1. `Generate person list` toegevoegd met batchgroottes `100`, `500` en `1000`, zodat grotere sets sneller beoordeeld kunnen worden.
2. `Random global` aangepast naar een neutralere globale mix in plaats van een impliciete regio-pick.
3. Bug opgelost waarbij `eye_color` verkeerd werd gesampled, waardoor bruin te dominant werd.
4. Gebalanceerde batchmodus toegevoegd voor volledig random generaties, zodat kleur- en stijlstreaks minder extreem worden.
5. Batch output genormaliseerd naar promptlijsten van exact één regel per prompt en direct kopieerbaar gemaakt.
6. Apart `hairstyle` veld toegevoegd in plaats van alleen generiek haar op basis van kleur, type en lengte.
7. Haarcatalogus uitgebreid met duidelijkere silhouetten zoals bob, pixie, twists, braids, locs en pulled-back styles.
8. Kapsels gender-/presentation-compatibel gemaakt zodat mannelijke profielen niet meer in duidelijk vrouwelijk gecodeerde kapsels vallen.
9. `hairline` / baldness logica toegevoegd met receding hairlines, thinning crowns en bald states voor realistischere mannelijke variatie.
10. `Random global` batch harder gebalanceerd op haar- en oogkleur om full-random minder familie-achtig te maken.
11. Haar verder verbreed met expliciete long-straight archetypes zoals `long_loose_straight_layers`, `smooth_long_face_framing_layers` en `long_soft_blowout_layers`.
12. Nieuwe haarvelden toegevoegd voor `hair_parting` en `hair_finish` zodat prompts minder vaak op dezelfde haarbeschrijving eindigen.
13. Gendergevoelige hair-length verdelingen toegevoegd, zodat bijvoorbeeld vrouwelijke profielen vaker realistische lange haarlengtes krijgen.
14. Extra gezichtsvariatie toegevoegd via `eyebrow_style`, `facial_hair`, `piercings` en `distinctive_features`.
15. Zichtbare tattoos toegevoegd, met een lage kans in single generation en een genormaliseerde rate van ongeveer `4%` in batch generation.
16. Lichte natuurlijke `facial_asymmetry` toegevoegd zodat gezichten minder perfect gespiegeld voelen.
17. Nieuwe zichtbare variatie-assen toegevoegd: `eyewear`, `jewelry`, `visible_scars` en `cultural_styling`.
18. Subtiele `expression`, `gaze_direction` en `head_pose` variatie toegevoegd om portretten minder statisch te maken.
19. Prompttaal op meerdere plekken aangescherpt zodat een beeldmodel deze variaties ook echt als visuele instructies kan lezen.
20. `Field data` view toegevoegd zodat alle visual/context fields en hun mogelijke waarden inspecteerbaar zijn.
21. `expression` en `facial_asymmetry` losgekoppeld van leeftijd, omdat dit anders kunstmatige patronen introduceert.
22. `jewelry`, `piercings` en `tattoos` minder hard demografisch gestuurd gemaakt.
23. Kinderbrillen mogelijk gemaakt door eyewear compatibility te corrigeren.
24. Extra morphology-assen toegevoegd voor ogen, brows, neus, mond, jukbeenderen, kin, voorhoofd, nek, schouders, facial fullness, visible body build en freckles.
25. `eye_shape` richting explicietere IDs gebracht zoals `almond_eyes`, `round_eyes` en `deep_set_eyes`.
26. Promptbuilder opgesplitst in duidelijkere blokken zoals eye/brow identity, nose/mouth structure, facial structure en visible build.
27. Productrichting aangescherpt: dit prototype moet later kunnen doorgroeien naar een online character database met gekoppelde images, filtering, import via VL extraction, en controlled variant generation.
28. Belangrijke toekomstige architectuur vastgelegd: canonical visual field registry als bron voor generator, `Field data`, VL system prompt, parser/normalizer, filters en prompt output.
29. `VL prompt` tab toegevoegd die een visual-language system prompt dynamisch opbouwt uit de huidige enum data.
30. `Import JSON` tab toegevoegd voor het plakken van extraction JSON, alias-normalisatie en conversie naar een prompt-preview.
31. Import-parser toleranter gemaakt voor VLM edge cases zoals markdown fences, comments, trailing commas, extra tekst rond JSON en afgekapt JSON met ontbrekende closing braces.
32. Import-flow opgesplitst in `Parse JSON` en `Generate prompt`, met handmatige controls voor age, age group, gender presentation, country/origin metadata en region profile voordat de prompt wordt gebouwd.
33. `facial_hair` uitgebreid met fijnmazigere snor-, stubble- en beard-varianten zoals `soft_mustache_with_light_stubble`, `defined_mustache_with_stubble`, `patchy_stubble`, `short_full_beard` en `full_beard`.
34. Compacte `portrait_direction` laag toegevoegd met presence, gaze intensity, mouth/brow expression detail, framing en casting style zodat prompts minder als morphology checklist lezen en meer model presence kunnen sturen.
35. Objectieve morphology uitgebreid met fijnere assen voor jaw width/angle/definition, mandible prominence, upper/lower lip fullness, lip projection, lip ratio, eyebrow thickness/arch/length/separation, cheekbone width, hair volume en hair arrangement.
36. VLM system prompt aangescherpt met instructies om de volledige enum-range te gebruiken, zichtbare extreme kenmerken niet naar `medium`/`balanced` te trekken en features onafhankelijk te beoordelen.
37. `VL prompt` modulair gemaakt: core facial morphology blijft standaard, terwijl image quality, hair/grooming, portrait direction en visible details optioneel aan/uit gezet kunnen worden voor compactere VLM extracties.
38. VLM extractie omgezet naar presets: `Core face + hair`, `Portrait style`, `Lighting/rendering` en `Full character`, zodat de import/prompt-flow later per laag stuurbaar blijft.
39. Nieuwe promptlaag toegevoegd voor `background_style`, `lighting_style` en `rendering_style`; deze velden staan nu in Field data, de VLM prompt, de importer en de promptbuilder.
40. Hair import aangescherpt voor cornrows/scalp-braided styles: nieuwe `straight_back_cornrows` en `cornrows_pulled_back` hairstyle keys, alias-normalisatie, VLM instructie en importer-coherency repair zodat zulke kapsels niet terugvallen naar losse lange kapsels.
41. Skin/eye fidelity gefixt: `eye_color` gebruikt nu canonical importwaarden zoals `brown_eyes`, dark/light brown eye aliases normaliseren naar brown eyes, VLM prompt noemt skin tone en eye color identity-critical, en de promptbuilder gebruikt field-aware phrases zodat `medium`, `dark_brown` en `long` niet meer door key-collisions verkeerd gelezen worden.
42. Import-prompt contamination opgelost: de import-route gebruikt geen random visible details/accessoires/portrait-style defaults meer uit de gegenereerde base person. Optionele promptregels worden alleen opgenomen als het veld expliciet uit de VLM JSON is toegepast; ontbrekende velden betekenen “niet noemen”, niet “random invullen”.
43. Import prompt generation strenger gemaakt: ook core morphology-, hair-, aging-, pose- en lightingregels worden per veld opgebouwd en alleen gebruikt wanneer het veld in de VLM JSON toegepast is. De VLM prompt instrueert nu expliciet dat onduidelijke velden `unknown` moeten blijven, zodat de app ze kan weglaten.
