import { Link as RouterLink, type LinkProps } from 'react-router';

/**
 * SafeLink - A wrapper around react-router's Link that filters out Figma inspector props
 * 
 * This prevents React warnings about unrecognized props being passed to DOM elements.
 * Figma Make's inspector adds props like _fgT, _fgt, _fgS, _fgs, _fgB, _fgb to components,
 * and these need to be filtered before reaching the DOM.
 */
export const SafeLink = ({ ...props }: LinkProps & { [key: string]: any }) => {
  // Filter out Figma-specific props that shouldn't be passed to DOM elements
  const { _fgT, _fgt, _fgS, _fgs, _fgB, _fgb, ...cleanProps } = props;

  return <RouterLink {...cleanProps} />;
};

// Export as Link for drop-in replacement
export const Link = SafeLink;