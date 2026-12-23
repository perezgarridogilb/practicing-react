import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';

import {CardResume} from './CardResume';

const meta: Meta<typeof CardResume> = {
  component: CardResume,
};

export default meta;

type Story = StoryObj<typeof CardResume>;

export const Basic: Story = {args: {}};
