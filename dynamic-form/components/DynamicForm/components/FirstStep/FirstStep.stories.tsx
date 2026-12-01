import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';

import {FirstStep} from './FirstStep';

const meta: Meta<typeof FirstStep> = {
  component: FirstStep,
};

export default meta;

type Story = StoryObj<typeof FirstStep>;

export const Basic: Story = {args: {}};
