// Visual mode configurations

export interface VisualModeConfig {
  id: string;
  name: string;
  nameCn: string;
  lighting: string;
  colorGrade: string;
  cameraStyle: string;
  mood: string;
  imageStylePrompt: string;
}

export const VISUAL_MODES: Record<string, VisualModeConfig> = {
  "brutal-cinematic": {
    id: "brutal-cinematic",
    name: "Brutal Cinematic",
    nameCn: "黑色电影感",
    lighting: "low-key, single hard source, deep shadows, rim light",
    colorGrade: "desaturated, teal-orange split, crushed blacks, warm skin tones",
    cameraStyle: "locked-off or slow push-in, wide to medium, symmetrical framing",
    mood: "oppressive, cold, judged, confined",
    imageStylePrompt:
      "cinematic film still, low-key lighting, desaturated color grade, 35mm film grain, " +
      "minimal set design, single figure or symbolic object, deep shadows, " +
      "restrained composition, no text, no UI, no graphic design elements",
  },
  "psychological-drama": {
    id: "psychological-drama",
    name: "Psychological Drama",
    nameCn: "心理短剧",
    lighting: "motivated practicals, dim interior, window light, underexposed",
    colorGrade: "muted, slightly green-tinted shadows, cold highlights",
    cameraStyle: "close-up, over-shoulder, shallow DOF, slight handheld drift",
    mood: "internal, suffocating, self-reflective, anxious",
    imageStylePrompt:
      "psychological drama still, close-up framing, shallow depth of field, " +
      "dim interior lighting, practical light sources, muted color palette, " +
      "realistic human figure, no stylization, no fantasy elements",
  },
  "editorial-symbolic": {
    id: "editorial-symbolic",
    name: "Editorial Symbolic",
    nameCn: "杂志感象征主义",
    lighting: "soft directional, controlled, studio-quality, single subject",
    colorGrade: "clean, neutral, high dynamic range, subtle warmth",
    cameraStyle: "medium shot, centered, clean background, product-photo precision",
    mood: "contemplative, elevated, intellectual, restrained luxury",
    imageStylePrompt:
      "editorial photography, symbolic still life or single figure, " +
      "clean background, soft directional lighting, " +
      "high-end magazine quality, minimal composition, no text overlays",
  },
  "documentary-realism": {
    id: "documentary-realism",
    name: "Documentary Realism",
    nameCn: "纪录片感",
    lighting: "natural available light, overcast or golden hour, uncontrolled",
    colorGrade: "natural, low saturation, slight grain, honest skin tones",
    cameraStyle: "handheld slight drift, observational distance, eye-level",
    mood: "authentic, unfiltered, honest, grounded",
    imageStylePrompt:
      "documentary photograph, natural lighting, observational framing, " +
      "real environment, unposed, low saturation, slight film grain, " +
      "no staging, no studio setup, honest and grounded",
  },
  "dark-growth": {
    id: "dark-growth",
    name: "Dark Growth",
    nameCn: "黑暗成长",
    lighting: "starts dark with single point of light, gradually opens to dawn",
    colorGrade: "cold shadows transitioning to warm highlights, teal to amber",
    cameraStyle: "starts tight and close, gradually pulls back to reveal space",
    mood: "disciplined, emerging, compound returns, quiet determination",
    imageStylePrompt:
      "dark-to-light progression, single figure in dark space with emerging light, " +
      "hand details, writing, time passing metaphor, dawn light breaking, " +
      "disciplined composition, no fantasy, no decoration",
  },
};
