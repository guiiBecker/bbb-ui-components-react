import styled, { css, keyframes } from 'styled-components';
import { colorWhite } from '../../stylesheets/palette';
import { AVATAR_SIZES } from './constants';
import { AvatarSizeValue, StyledAvatarProps } from './types';

const DIMENSIONS: Record<string, { dimension: string; fontSize: string; fontWeight: string }> = {
  [AVATAR_SIZES.SMALL]: { dimension: '1.625rem', fontSize: '0.625rem', fontWeight: '600' },
  [AVATAR_SIZES.MEDIUM]: { dimension: '3rem', fontSize: '1.125rem', fontWeight: '500' },
  [AVATAR_SIZES.LARGE]: { dimension: '6rem', fontSize: '2.75rem', fontWeight: '400' },
};

// A CSS length sizes the box directly, and the initials keep the medium variant's ratio (1.125 / 3).
const getDimensions = (size: AvatarSizeValue) => (
  Object.prototype.hasOwnProperty.call(DIMENSIONS, size) ? DIMENSIONS[size] : {
    dimension: size,
    fontSize: `calc(${size} * 0.375)`,
    fontWeight: DIMENSIONS[AVATAR_SIZES.MEDIUM].fontWeight,
  }
);

// Mirrors BBB's talking indicator (a ring, in the user's own color, that spreads and fades out).
const talkingPulse = (color: string) => keyframes`
  0% { box-shadow: 0 0 0 0 ${color}; }
  100% { box-shadow: 0 0 0 4px transparent; }
`;

// Without animation, the ring stays still at the size and half the strength of the pulse's start.
const talkingStyles = css<StyledAvatarProps>`
  ${({ $isTalking, $animate, $color }) => $isTalking && $animate && css`
    animation: ${talkingPulse($color)} 1s infinite ease-in;
  `}
  ${({ $isTalking, $animate, $color }) => $isTalking && !$animate && css`
    box-shadow: 0 0 0 4px color-mix(in srgb, ${$color} 50%, transparent);
  `}
`;

export const AvatarInitials = styled.div<StyledAvatarProps>`
  width: ${({ $size }) => getDimensions($size).dimension};
  height: ${({ $size }) => getDimensions($size).dimension};
  border-radius: ${({ $isModerator }) => ($isModerator ? '20%' : '50%')};
  flex-shrink: 0;
  background: ${({ $color }) => $color};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${({ $size }) => getDimensions($size).fontSize};
  font-weight: ${({ $size }) => getDimensions($size).fontWeight};
  color: ${colorWhite};
  text-transform: uppercase;
  ${talkingStyles}
`;

export const AvatarImage = styled.img<StyledAvatarProps>`
  width: ${({ $size }) => getDimensions($size).dimension};
  height: ${({ $size }) => getDimensions($size).dimension};
  border-radius: ${({ $isModerator }) => ($isModerator ? '20%' : '50%')};
  flex-shrink: 0;
  object-fit: cover;
  border: 2px solid ${({ $color }) => $color};
  ${talkingStyles}
`;
