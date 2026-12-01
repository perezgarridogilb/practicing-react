import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';

import {SecondStep} from './SecondStep';

const meta: Meta<typeof SecondStep> = {
  component: SecondStep,
};

export default meta;

type Story = StoryObj<typeof SecondStep>;

export const Basic: Story = {args: {}};
