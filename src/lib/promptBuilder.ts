import type { CampaignType, GeneratedPerson } from "../types";
import { commaList, phrase } from "./phrases";

const campaignContext: Record<CampaignType, string> = {
  generic_casting: "professional casting portrait",
  healthcare: "believable healthcare campaign portrait",
  education: "warm education campaign portrait",
  public_service: "trustworthy public-service campaign portrait",
  banking: "trustworthy banking and insurance campaign portrait",
  tech: "modern technology campaign portrait",
  fashion: "realistic fashion casting headshot, still natural and believable",
  beauty: "natural beauty campaign portrait with realistic skin",
  sports: "active lifestyle campaign portrait",
  family: "family-oriented lifestyle portrait",
  luxury: "understated premium campaign portrait",
  local_business: "local business campaign portrait"
};

const fieldPhrases: Record<string, Record<string, string>> = {
  skin_tone: {
    very_light: "very light skin tone",
    light: "light skin tone",
    light_olive: "light olive skin tone",
    medium: "medium skin tone",
    medium_olive: "medium olive skin tone",
    medium_brown: "medium brown skin tone",
    dark_brown: "dark brown skin tone",
    deep_brown: "deep brown skin tone",
    very_deep_brown: "very deep brown skin tone"
  },
  hair_color: {
    black: "black",
    dark_brown: "dark brown",
    brown: "brown",
    light_brown: "light brown",
    dark_blonde: "dark blonde",
    blonde: "blonde",
    red_hair: "red",
    gray: "gray",
    white: "white",
    dyed_color: "subtly dyed"
  },
  eye_color: {
    blue: "blue eyes",
    green: "green eyes",
    hazel: "hazel eyes",
    brown: "brown eyes",
    brown_eyes: "brown eyes",
    gray: "gray eyes",
    gray_eyes: "gray eyes"
  },
  hair_length: {
    shaved: "shaved",
    buzz_cut: "buzz-cut",
    short: "short",
    medium: "medium-length",
    shoulder_length: "shoulder-length",
    long: "long",
    very_long: "very long"
  },
  face_shape: {
    oval: "oval face",
    round: "round face",
    square: "square face",
    rectangular: "rectangular face",
    heart_shaped: "heart-shaped face",
    diamond: "diamond-shaped face",
    long: "long face",
    broad: "broad face"
  }
};

type PromptBuildOptions = {
  includeOnlyFields?: Set<string>;
};

function fieldPhrase(field: string, value: string) {
  return fieldPhrases[field]?.[value] ?? phrase(value);
}

function includeField(options: PromptBuildOptions | undefined, field: string) {
  return !options?.includeOnlyFields || options.includeOnlyFields.has(field);
}

function phraseIfIncluded(options: PromptBuildOptions | undefined, field: string, value: string, useFieldPhrase = false) {
  if (!includeField(options, field)) return "";
  return useFieldPhrase ? fieldPhrase(field, value) : phrase(value);
}

function sentenceFromParts(prefix: string, parts: string[]) {
  const visibleParts = parts.filter(Boolean);
  return visibleParts.length ? `${prefix}${commaList(visibleParts)}.` : "";
}

export function buildHeadshotPrompt(person: GeneratedPerson, options?: PromptBuildOptions): string {
  const v = person.visual;
  const genderWord = phrase(person.gender_presentation);
  const vibe = commaList(person.casting.personality_vibe);

  const portraitDirectionSentence = sentenceFromParts("Portrait direction: ", [
    phraseIfIncluded(options, "casting_style", v.casting_style),
    phraseIfIncluded(options, "presence_vibe", v.presence_vibe),
    phraseIfIncluded(options, "portrait_framing", v.portrait_framing),
    phraseIfIncluded(options, "gaze_intensity", v.gaze_intensity),
    phraseIfIncluded(options, "mouth_expression_detail", v.mouth_expression_detail),
    phraseIfIncluded(options, "brow_expression_detail", v.brow_expression_detail)
  ]);
  const skinFaceSentence = sentenceFromParts("The person has ", [
    phraseIfIncluded(options, "skin_tone", v.skin_tone, true),
    phraseIfIncluded(options, "skin_undertone", v.skin_undertone),
    phraseIfIncluded(options, "skin_texture", v.skin_texture),
    phraseIfIncluded(options, "face_shape", v.face_shape, true),
    phraseIfIncluded(options, "head_shape", v.head_shape)
  ]);
  const eyeBrowSentence = sentenceFromParts("Eye and brow identity: ", [
    phraseIfIncluded(options, "eye_color", v.eye_color, true),
    phraseIfIncluded(options, "eye_shape", v.eye_shape),
    phraseIfIncluded(options, "eye_size", v.eye_size),
    phraseIfIncluded(options, "eye_spacing", v.eye_spacing),
    phraseIfIncluded(options, "canthal_tilt", v.canthal_tilt),
    phraseIfIncluded(options, "eyelid_type", v.eyelid_type),
    phraseIfIncluded(options, "under_eye_detail", v.under_eye_detail),
    phraseIfIncluded(options, "eyebrow_style", v.eyebrow_style),
    phraseIfIncluded(options, "eyebrow_thickness", v.eyebrow_thickness),
    phraseIfIncluded(options, "eyebrow_arch", v.eyebrow_arch),
    phraseIfIncluded(options, "eyebrow_length", v.eyebrow_length),
    phraseIfIncluded(options, "eyebrow_separation", v.eyebrow_separation),
    phraseIfIncluded(options, "eyebrow_density", v.eyebrow_density),
    phraseIfIncluded(options, "eyebrow_position", v.eyebrow_position),
    phraseIfIncluded(options, "brow_ridge_prominence", v.brow_ridge_prominence)
  ]);
  const noseMouthSentence = sentenceFromParts("Nose and mouth structure: ", [
    phraseIfIncluded(options, "nose_size", v.nose_size),
    phraseIfIncluded(options, "nose_length", v.nose_length),
    phraseIfIncluded(options, "nose_profile", v.nose_profile),
    phraseIfIncluded(options, "nose_bridge_width", v.nose_bridge_width),
    phraseIfIncluded(options, "nose_tip_shape", v.nose_tip_shape),
    phraseIfIncluded(options, "nostril_width", v.nostril_width),
    phraseIfIncluded(options, "nostril_visibility", v.nostril_visibility),
    phraseIfIncluded(options, "mouth_width", v.mouth_width),
    phraseIfIncluded(options, "mouth_shape", v.mouth_shape),
    phraseIfIncluded(options, "lip_fullness", v.lip_fullness),
    phraseIfIncluded(options, "upper_lip_fullness", v.upper_lip_fullness),
    phraseIfIncluded(options, "lower_lip_fullness", v.lower_lip_fullness),
    phraseIfIncluded(options, "upper_to_lower_lip_ratio", v.upper_to_lower_lip_ratio),
    phraseIfIncluded(options, "lip_projection", v.lip_projection),
    phraseIfIncluded(options, "cupid_bow_definition", v.cupid_bow_definition),
    phraseIfIncluded(options, "philtrum_length", v.philtrum_length)
  ]);
  const facialStructureSentence = sentenceFromParts("Facial structure: ", [
    phraseIfIncluded(options, "facial_fullness", v.facial_fullness),
    phraseIfIncluded(options, "cheek_fullness", v.cheek_fullness),
    phraseIfIncluded(options, "cheekbone_height", v.cheekbone_height),
    phraseIfIncluded(options, "cheekbone_width", v.cheekbone_width),
    phraseIfIncluded(options, "cheekbone_prominence", v.cheekbone_prominence),
    phraseIfIncluded(options, "jaw_shape", v.jaw_shape),
    phraseIfIncluded(options, "jaw_width", v.jaw_width),
    phraseIfIncluded(options, "jaw_angle", v.jaw_angle),
    phraseIfIncluded(options, "jaw_definition", v.jaw_definition),
    phraseIfIncluded(options, "mandible_prominence", v.mandible_prominence),
    phraseIfIncluded(options, "chin_shape", v.chin_shape),
    phraseIfIncluded(options, "forehead_height", v.forehead_height),
    phraseIfIncluded(options, "freckle_pattern", v.freckle_pattern),
    phraseIfIncluded(options, "facial_asymmetry", v.facial_asymmetry)
  ]);
  const visibleBuildSentence = sentenceFromParts("Visible build: ", [
    phraseIfIncluded(options, "visible_body_build", v.visible_body_build),
    phraseIfIncluded(options, "neck_width", v.neck_width),
    phraseIfIncluded(options, "shoulder_frame", v.shoulder_frame)
  ]);
  const agingSentence = sentenceFromParts("Aging and realism: ", [
    phraseIfIncluded(options, "pore_visibility", v.pore_visibility),
    includeField(options, "wrinkle_level") ? `${phrase(v.wrinkle_level)} wrinkles` : "",
    includeField(options, "crow_feet") ? `${phrase(v.crow_feet)} crow's feet` : "",
    includeField(options, "nasolabial_folds") ? `${phrase(v.nasolabial_folds)} nasolabial folds` : ""
  ]);
  const poseExpressionSentence = sentenceFromParts("Pose and expression: ", [
    phraseIfIncluded(options, "expression", v.expression),
    phraseIfIncluded(options, "gaze_direction", v.gaze_direction),
    phraseIfIncluded(options, "head_pose", v.head_pose)
  ]);
  const hairSentence = sentenceFromParts("Hair: ", [
    phraseIfIncluded(options, "hair_color", v.hair_color, true),
    phraseIfIncluded(options, "hair_type", v.hair_type),
    phraseIfIncluded(options, "hair_length", v.hair_length, true),
    phraseIfIncluded(options, "hairstyle", v.hairstyle),
    phraseIfIncluded(options, "hair_parting", v.hair_parting),
    phraseIfIncluded(options, "hair_finish", v.hair_finish),
    phraseIfIncluded(options, "hairline", v.hairline)
  ]);
  const hairStructureSentence = sentenceFromParts("Hair structure: ", [
    phraseIfIncluded(options, "hair_volume", v.hair_volume),
    phraseIfIncluded(options, "hair_arrangement", v.hair_arrangement)
  ]);
  const facialHairSentence = includeField(options, "facial_hair")
    ? `Facial hair: ${phrase(v.facial_hair)}.`
    : "";
  const eyewearSentence = includeField(options, "eyewear") && v.eyewear !== "no_eyewear"
    ? `Eyewear: ${phrase(v.eyewear)}.`
    : "";
  const piercingSentence = includeField(options, "piercings") && v.piercings.length > 0
    ? `Accessories and adornment: ${commaList(v.piercings.map(phrase))}.`
    : "";
  const jewelrySentence = includeField(options, "jewelry") && v.jewelry.length > 0
    ? `Visible jewelry: ${commaList(v.jewelry.map(phrase))}.`
    : "";
  const tattooSentence = includeField(options, "tattoos") && v.tattoos.length > 0
    ? `Visible tattoos: ${commaList(v.tattoos.map(phrase))}.`
    : "";
  const scarSentence = includeField(options, "visible_scars") && v.visible_scars.length > 0
    ? `Visible scar detail: ${commaList(v.visible_scars.map(phrase))}.`
    : "";
  const culturalStylingSentence = includeField(options, "cultural_styling") && v.cultural_styling.length > 0
    ? `Styling cues: ${commaList(v.cultural_styling.map(phrase))}.`
    : "";
  const distinctiveSentence = includeField(options, "distinctive_features") && v.distinctive_features.length > 0
    ? `Distinctive details: ${commaList(v.distinctive_features.map(phrase))}.`
    : "";
  const photographyStyleParts = [
    phraseIfIncluded(options, "background_style", v.background_style),
    phraseIfIncluded(options, "lighting_style", v.lighting_style),
    phraseIfIncluded(options, "rendering_style", v.rendering_style)
  ].filter(Boolean);
  const photographySentence = `Photography and rendering: ${[
    ...photographyStyleParts,
    "realistic 85mm portrait lens",
    "shallow depth of field",
    "high-resolution facial detail",
    "natural skin texture",
    "realistic eyes",
    "subtle imperfections",
    "no glamour retouching"
  ].join(", ")}.`;

  return [
    `Photorealistic professional headshot of a ${person.age}-year-old ${person.country_of_origin} ${genderWord}.`,
    portraitDirectionSentence,
    skinFaceSentence,
    eyeBrowSentence,
    noseMouthSentence,
    facialStructureSentence,
    visibleBuildSentence,
    agingSentence,
    poseExpressionSentence,
    hairSentence,
    hairStructureSentence,
    facialHairSentence,
    eyewearSentence,
    piercingSentence,
    jewelrySentence,
    tattooSentence,
    scarSentence,
    culturalStylingSentence,
    distinctiveSentence,
    `Expression and casting: ${vibe} presence, ${campaignContext[person.casting.campaign_type]}, grounded everyday realism, not a fashion-model caricature.`,
    photographySentence
  ].filter(Boolean).join(" ");
}

export function buildNegativePrompt(): string {
  return [
    "cartoon",
    "anime",
    "CGI",
    "3D render",
    "plastic skin",
    "wax skin",
    "overly smooth skin",
    "beauty filter",
    "over-retouched",
    "fashion model exaggeration",
    "caricature",
    "ethnic stereotype",
    "distorted face",
    "asymmetrical eyes",
    "cross-eye",
    "bad teeth",
    "extra teeth",
    "deformed ears",
    "uncanny valley",
    "over-sharpened",
    "low resolution",
    "bad anatomy",
    "AI artifacts",
    "fake pores",
    "melting skin",
    "wrong age"
  ].join(", ");
}
