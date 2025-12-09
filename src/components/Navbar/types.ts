export interface NavbarProps {
  favorites: string[];
}

export interface NavbarButtonProps {
  isExpanded: boolean;
  onClick?: () => void;
  icon: React.ReactNode;
  label: string;
  className?: string;
}
