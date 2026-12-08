import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import BBBAvatar from './component';
import { AVATAR_SIZE_VALUES, DEFAULT_AVATAR_SIZE } from './constants';

const meta = {
  title: 'BBBAvatar',
  component: BBBAvatar,
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'text',
      description: 'Full name of the user; used to render initials and to derive a deterministic fallback color.',
    },
    avatarUrl: {
      control: 'text',
      description: "URL of the user's avatar image. Falls back to initials when omitted or if the image fails to load.",
    },
    color: {
      control: 'color',
      description: 'Background color behind the initials (and border color on the image).',
    },
    size: {
      control: 'select',
      options: AVATAR_SIZE_VALUES,
      description: "Size variant ('small', 'medium', 'large') or a CSS length such as '2.5rem'; with a length, the initials scale to 37.5% of it.",
      table: { defaultValue: { summary: `${DEFAULT_AVATAR_SIZE}` } },
    },
    isModerator: {
      control: 'boolean',
      description: "Renders a rounded-square shape instead of a circle, matching BBB's moderator avatar treatment.",
      table: { defaultValue: { summary: 'false' } },
    },
    isYou: {
      control: 'boolean',
      description: 'Marks this avatar as belonging to the current user, applying BBB\'s "you" color in place of the fallback/computed color. Ignored when `color` is set.',
      table: { defaultValue: { summary: 'false' } },
    },
    isTalking: {
      control: 'boolean',
      description: "Shows a pulsing ring around the avatar, in its own color, matching BBB's talking indicator.",
      table: { defaultValue: { summary: 'false' } },
    },
    children: {
      control: false,
      description: "Content shown in place of the image and the initials, on the avatar's color, such as an emoji or an icon.",
    },
    dataTest: {
      control: 'text',
      description: 'Value for the data-test attribute on the avatar element (the `<img>`, or the initials/content box).',
    },
    animate: {
      control: 'boolean',
      description: 'Animates the talking ring; when false, `isTalking` shows a static ring instead, e.g. when the user turned animations off.',
      table: { defaultValue: { summary: 'true' } },
    },
    disableTooltip: {
      control: 'boolean',
      description: 'Disables the tooltip that shows the full `name` on hover.',
      table: { defaultValue: { summary: 'false' } },
    },
  },
} satisfies Meta<typeof BBBAvatar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Falls back to initials when no image is given, next to an avatar rendering a provided image. */
export const Default: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <BBBAvatar {...args} name="Arthur Kaminski" />
      <BBBAvatar {...args} name="Arthur Kaminski" avatarUrl="https://i.pravatar.cc/150?img=60" />
    </div>
  ),
};

/** All size variants rendered side by side. */
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
      {AVATAR_SIZE_VALUES.map((size) => (
        <BBBAvatar {...args} key={size} name="Arthur Kaminski" size={size} />
      ))}
    </div>
  ),
};

/** The default circular shape next to the rounded-square shape used for moderators. */
export const Types: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <BBBAvatar {...args} name="Arthur Kaminski" />
      <BBBAvatar {...args} name="Arthur Kaminski" isModerator />
    </div>
  ),
};

/** Different names deriving different colors from the deterministic fallback, next to an explicit custom color override. */
export const Colors: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <BBBAvatar {...args} name="Arthur Kaminski" />
      <BBBAvatar {...args} name="Beatriz Nunes" />
      <BBBAvatar {...args} name="Carlos Eduardo" />
      <BBBAvatar {...args} name="Diana Prince" />
      <BBBAvatar {...args} name="Fernanda Lima" />
      <BBBAvatar {...args} name="Gustavo Rocha" />
      <BBBAvatar {...args} name="Isabela Torres" />
      <BBBAvatar {...args} name="Arthur Kaminski" color="#0F70D7" />
      <BBBAvatar {...args} name="Beatriz Nunes" color="#2DD36F" />
      <BBBAvatar {...args} name="Arthur Kaminski" isYou />
    </div>
  ),
};

/** Not talking next to the pulsing ring shown while the user is speaking. */
export const Talking: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <BBBAvatar {...args} name="Arthur Kaminski" />
      <BBBAvatar {...args} name="Arthur Kaminski" isTalking />
    </div>
  ),
};

/** Sizes the avatar with a CSS length instead of a variant; the initials scale with it. */
export const CustomSize: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <BBBAvatar {...args} name="Arthur Kaminski" size="2rem" />
      <BBBAvatar {...args} name="Arthur Kaminski" size="2.5rem" />
      <BBBAvatar {...args} name="Arthur Kaminski" size="66px" />
    </div>
  ),
  args: { name: 'Arthur Kaminski' },
};

/** Shows custom content (here, a reaction emoji) in place of the image and the initials. */
export const CustomContent: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <BBBAvatar {...args} name="Arthur Kaminski">😃</BBBAvatar>
      <BBBAvatar {...args} name="Arthur Kaminski" avatarUrl="https://i.pravatar.cc/150?img=60">👍</BBBAvatar>
    </div>
  ),
  args: { name: 'Arthur Kaminski' },
};

/** Talking indicator without animation: a static ring, for users who turned animations off. */
export const TalkingWithoutAnimation: Story = {
  args: { name: 'Arthur Kaminski', isTalking: true, animate: false },
};
