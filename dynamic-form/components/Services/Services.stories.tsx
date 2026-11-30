import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';

import {Services} from './Services';

const meta: Meta<typeof Services> = {
  component: Services,
};

export default meta;

type Story = StoryObj<typeof Services>;

export const Basic: Story = {args: {}};
