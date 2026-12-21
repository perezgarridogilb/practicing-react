import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';

import {Resume} from './Resume';

const meta: Meta<typeof Resume> = {
  component: Resume,
};

export default meta;

type Story = StoryObj<typeof Resume>;

export const Basic: Story = {args: {}};
