import { usePreferences } from '../../preferences.jsx'

function SiteFooter() {
  const { t } = usePreferences()
  return (
    <footer className="flex items-center justify-center py-6 text-xs text-neutral-500">
      © {new Date().getFullYear()} Rafael Januário · {t.footer}
    </footer>
  );
}

export default SiteFooter;