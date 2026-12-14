import { TranslationButton } from '../../component/translationButton'

interface IMenuButton {
  Component: ({ handleLanguageToggle }: { handleLanguageToggle: () => void }) => React.JSX.Element
  title: string
}

export const menuButton: IMenuButton[] = [
  {
    Component: TranslationButton,
    title: 'translate',
  },
]
