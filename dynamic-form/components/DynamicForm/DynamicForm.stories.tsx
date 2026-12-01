import React from 'react';
import type {Meta, StoryObj} from '@storybook/react';

import {DynamicForm} from './DynamicForm';

const meta: Meta<typeof DynamicForm> = {
  component: DynamicForm,
};

export default meta;

type Story = StoryObj<typeof DynamicForm>;

export const Basic: Story = {args: {}};
