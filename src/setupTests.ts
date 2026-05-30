import '@testing-library/jest-dom';

jest.mock('framer-motion', () => {
  const React = require('react');
  const filterMotionProps = (props: Record<string, unknown>) => {
    const filtered = { ...props };
    [
      'initial', 'animate', 'exit', 'transition', 'whileHover', 'whileTap',
      'whileInView', 'viewport', 'variants', 'custom', 'layout', 'layoutId',
      'onAnimationStart', 'onAnimationComplete', 'style',
    ].forEach((key) => delete filtered[key]);
    return filtered;
  };

  const MotionProxy = new Proxy(
    {},
    {
      get: (_target, prop: string) =>
        React.forwardRef(({ children, ...props }: { children?: React.ReactNode }, ref: React.Ref<HTMLElement>) =>
          React.createElement(prop, { ...filterMotionProps(props), ref }, children)
        ),
    }
  );

  return {
    motion: MotionProxy,
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => 0,
    useInView: () => true,
  };
});
