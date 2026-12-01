import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';

import {ThirdStep} from './ThirdStep';

const meta: Meta<typeof ThirdStep> = {
  component: ThirdStep,
};

export default meta;

type Story = StoryObj<typeof ThirdStep>;

export const Basic: Story = {args: {}};
