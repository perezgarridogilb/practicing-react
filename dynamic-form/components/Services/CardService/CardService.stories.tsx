import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';

import {CardService} from './CardService';

const meta: Meta<typeof CardService> = {
  component: CardService,
};

export default meta;

type Story = StoryObj<typeof CardService>;

export const Basic: Story = {args: {}};
