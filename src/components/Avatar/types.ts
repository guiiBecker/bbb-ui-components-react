import type React from 'react';
import { AVATAR_SIZE_VALUES } from './constants';

export type AvatarSize = typeof AVATAR_SIZE_VALUES[number];

// A size variant or any CSS length; `string & {}` keeps the variants in editor autocomplete.
export type AvatarSizeValue = AvatarSize | (string & {});

export interface StyledAvatarProps {
  $size: AvatarSizeValue;
  $color: string;
  $isModerator: boolean;
  $isTalking: boolean;
  $animate: boolean;
}

export interface AvatarProps {
  /** Full name of the user; used to render initials, to derive a deterministic fallback color, and as the tooltip content. */
  name: string;

  /** URL of the user's avatar image. Falls back to initials when omitted or if the image fails to load. */
  avatarUrl?: string;

  /** Background color behind the initials (and border color on the image). @default a color deterministically derived from `name`, or BBB's "you" color when `isYou` is set */
  color?: string;

  /** Size variant ('small', 'medium', 'large') or a CSS length such as '2.5rem'; with a length, the initials scale to 37.5% of it. @default 'medium' */
  size?: AvatarSizeValue;

  /** Renders a rounded-square shape instead of a circle, matching BBB's moderator avatar treatment. @default false */
  isModerator?: boolean;

  /** Marks this avatar as belonging to the current user, applying BBB's "you" color in place of the fallback/computed color. Ignored when `color` is set. @default false */
  isYou?: boolean;

  /** Shows a pulsing ring around the avatar, in its own color, matching BBB's talking indicator. @default false */
  isTalking?: boolean;

  /** Content shown in place of the image and the initials, on the avatar's color, such as an emoji or an icon. */
  children?: React.ReactNode;

  /** Value for the `data-test` attribute on the avatar element (the `<img>`, or the initials/content box). */
  dataTest?: string;

  /** Animates the talking ring; when false, `isTalking` shows a static ring instead, e.g. when the user turned animations off. @default true */
  animate?: boolean;

  /** Disables the tooltip that shows the full `name` on hover. @default false */
  disableTooltip?: boolean;
}
