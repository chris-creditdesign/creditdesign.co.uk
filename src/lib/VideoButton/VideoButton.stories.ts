import type { Meta, StoryObj } from '@storybook/sveltekit';
import { expect, fn } from 'storybook/test';
import VideoButton from './index.svelte';

const meta = { component: VideoButton, args: { onclick: fn() } } satisfies Meta<typeof VideoButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Paused: Story = {
	play: async ({ canvas, userEvent, args }) => {
		const button = canvas.getByRole('switch', { name: 'Play video' });
		await userEvent.click(button);
		await expect(args.onclick).toHaveBeenCalledOnce();
	}
};

export const Playing: Story = {
	args: { paused: false },
	play: async ({ canvas }) => {
		await expect(canvas.getByRole('switch', { name: 'Pause video' })).toBeVisible();
	}
};
