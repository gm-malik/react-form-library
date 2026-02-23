import type { Preview } from '@storybook/react-vite'
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
// import "primeicons/primeicons.css";
import '../../storybook/index.css';
const preview: Preview = {
  parameters: {
    backgrounds: {
      values: [
        { name: 'Maroon', value: '#0f0' },
        { name: 'Red', value: '#f00' },
        { name: 'Green', value: '#0f0' },
        { name: 'Blue', value: '#00f' },
      ]
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
};

export default preview;