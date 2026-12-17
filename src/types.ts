export type Service = {
  title: string;
  description: string;
  icon: string;
};

export type TeamMember = {
  name: string;
  title: string;
  image: string;
};

export type Work = {
  title: string;
  description: string;
  image: string;
};
export type ThemeProps = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

export type Theme = 'light' | 'dark';