import type { StoryObj, Meta } from '@storybook/react-vite';
import { Button } from './Button';


type Story = StoryObj<Meta<typeof Button>>;

const meta = {
    title: 'Inputs/Button',
    component: Button,
    tags: ['autodocs'],
} satisfies Meta<typeof Button>;

export default meta;


export const Dark: Story = {
    args: {
        label: 'Click me!',
        onClick: () => alert('Button clicked me!')
    },
};

export const Light = {
    args: {
        label: 'Secondary Button',
        onClick: () => alert('Button clicked! me')
    },
};

export const Maroon = {
    args: {
        label: 'Secondary Button',
        onClick: () => alert('Button clicked me!')
    },

}

