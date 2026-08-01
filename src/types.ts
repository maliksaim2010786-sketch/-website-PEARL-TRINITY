export interface SolutionItem {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  icon: string;
}

export interface IndustryItem {
  title: string;
  description: string;
  icon: string;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
  icon: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: string;
}
