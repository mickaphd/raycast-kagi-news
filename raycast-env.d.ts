/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Language - Article language. Note: Kagi has temporarily disabled translations to manage costs, so only English and each article's original language currently display correctly. Other options are kept here and will work again once Kagi restores the feature. */
  "language": "default" | "en" | "es" | "fr" | "de" | "it" | "pt" | "pt-BR" | "ja" | "ko" | "zh" | "zh-Hans" | "zh-Hant" | "nl" | "pl" | "ru" | "sv" | "fi" | "nb" | "tr" | "th" | "uk" | "ca" | "hi" | "ar" | "he" | "lb",
  /** Display Sections - Business takeaways of the story, as bullet points */
  "showBusinessAnglePoints": boolean,
  /**  - Business takeaways of the story, as a short analysis */
  "showBusinessAngleText": boolean,
  /**  - Role of food and cuisine in the story */
  "showCulinarySignificance": boolean,
  /**  - Design ideas behind the product or project in the story */
  "showDesignPrinciples": boolean,
  /**  - Notable places and attractions of the destination in the story */
  "showDestinationHighlights": boolean,
  /**  - A related fact about the story */
  "showDidYouKnow": boolean,
  /**  - Do-it-yourself tips and instructions related to the story */
  "showDiyTips": boolean,
  /**  - Expected effects of the story on the economy */
  "showEconomicImplications": boolean,
  /**  - What is expected to happen next */
  "showFutureOutlook": boolean,
  /**  - How the game in the story plays, as bullet points */
  "showGameplayMechanics": boolean,
  /**  - Political background between the countries or parties involved */
  "showGeopoliticalContext": boolean,
  /**  - Key points of the story, as bullet points */
  "showTalkingPoints": boolean,
  /**  - Context on the events that led to the story */
  "showHistoricalBackground": boolean,
  /**  - Effects of the story on the people affected */
  "showHumanitarianImpact": boolean,
  /**  - How the story affects its industry, as bullet points */
  "showIndustryImpact": boolean,
  /**  - How governments and organizations abroad responded */
  "showInternationalReactions": boolean,
  /**  - Main people and organizations involved in the story */
  "showKeyPlayers": boolean,
  /**  - Current league or tournament rankings, for sports stories */
  "showLeagueStandings": boolean,
  /**  - Where the story takes place */
  "showLocation": boolean,
  /**  - Key figures and results mentioned in the story */
  "showPerformanceStatistics": boolean,
  /**  - How the different parties and sources see the story */
  "showPerspectives": boolean,
  /**  - The same event as covered from the angle of other categories */
  "showOtherAngles": boolean,
  /**  - Link to the earlier story on the same event that this one updates */
  "showPreviousStory": boolean,
  /**  - Main image of the story, with its caption */
  "showPrimaryImage": boolean,
  /**  - Notable quote from the story, with its author and source */
  "showQuote": boolean,
  /**  - Why the story matters scientifically, with its key findings */
  "showScientificSignificance": boolean,
  /**  - Additional image of the story, with its caption */
  "showSecondaryImage": boolean,
  /**  - Common questions about the story, with short answers */
  "showSuggestedQna": boolean,
  /**  - Technical facts behind the story, as bullet points */
  "showTechnicalDetails": boolean,
  /**  - Specifications of the product or technology in the story */
  "showTechnicalSpecifications": boolean,
  /**  - Dated sequence of the key events of the story */
  "showTimeline": boolean,
  /**  - Travel warnings and recommendations related to the story */
  "showTravelAdvisory": boolean,
  /**  - Practical steps readers can take after the story */
  "showUserActionItems": boolean,
  /**  - How the story affects the user experience of a product */
  "showUserExperienceImpact": boolean
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `kagi-news` command */
  export type KagiNews = ExtensionPreferences & {}
  /** Preferences accessible in the `time-travel` command */
  export type TimeTravel = ExtensionPreferences & {}
}

declare namespace Preferences {
  namespace Widgets {
    export type Headlines = ExtensionPreferences & {
  /** Category - Kagi News category to show the headlines of */
  "category": "world" | "usa" | "europe" | "france" | "uk" | "germany" | "business" | "tech" | "science" | "sports" | "gaming" | "ai"
}
    export type Headlines2 = ExtensionPreferences & {
  /** Category - Kagi News category to show the headlines of */
  "category": "world" | "usa" | "europe" | "france" | "uk" | "germany" | "business" | "tech" | "science" | "sports" | "gaming" | "ai"
}
  }
}

declare namespace Arguments {
  /** Arguments passed to the `kagi-news` command */
  export type KagiNews = {}
  /** Arguments passed to the `time-travel` command */
  export type TimeTravel = {}
}

