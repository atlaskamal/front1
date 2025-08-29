import type { Dispatch, SetStateAction } from 'react';
import { Button } from '~/components/ui';

// أيقونة الفتح (>>)
const ChevronsRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m6 17 5-5-5-5" />
    <path d="m13 17 5-5-5-5" />
  </svg>
);

// أيقونة الإغلاق (<<)
const ChevronsLeftIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m11 17-5-5 5-5" />
    <path d="m18 17-5-5 5-5" />
  </svg>
);

export default function OpenSidebar({
  navVisible,
  setNavVisible,
}: {
  navVisible: boolean;
  setNavVisible: Dispatch<SetStateAction<boolean>>;
}) {
  const toggleNav = () => {
    setNavVisible((prev: boolean) => !prev);
  };

  return (
    <Button
      size="icon"
      variant="outline"
      className="rounded-xl border border-border-light bg-surface-secondary p-2 hover:bg-surface-hover"
      onClick={toggleNav}
    >
      {/* شرط لعرض الأيقونة المناسبة */}
      {navVisible ? <ChevronsLeftIcon /> : <ChevronsRightIcon />}
    </Button>
  );
}