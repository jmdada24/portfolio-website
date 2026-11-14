
'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarDays,
  Filter,
  Search,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { projects } from '@/lib/projects';
import ProjectCard from './ProjectCard';

type CategoryFilter =
  | 'All'
  | 'Full Stack'
  | 'Web'
  | 'AI'
  | 'Design';

type YearFilter = 'All' | number;
type MonthFilter = 'All' | string;
type PaginationItem = number | 'ellipsis';

const PROJECTS_PER_PAGE = 9;

const categories: CategoryFilter[] = [
  'All',
  'Full Stack',
  'Web',
  'AI',
  'Design',
];

const monthOrder = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export default function ProjectsGrid() {
  const [category, setCategory] =
    useState<CategoryFilter>('All');

  const [year, setYear] =
    useState<YearFilter>('All');

  const [month, setMonth] =
    useState<MonthFilter>('All');

  const [search, setSearch] = useState('');

  const [currentPage, setCurrentPage] = useState(1);

  const years = useMemo(() => {
    return Array.from(
      new Set(projects.map((project) => project.yearNumber))
    ).sort((a, b) => b - a);
  }, []);

  const months = useMemo(() => {
    return Array.from(
      new Set(projects.map((project) => project.monthShort))
    ).sort(
      (a, b) =>
        monthOrder.indexOf(a) - monthOrder.indexOf(b)
    );
  }, []);

  const filteredProjects = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return [...projects]
      .filter((project) => {
        const matchesCategory =
          category === 'All' ||
          project.category === category;

        const matchesYear =
          year === 'All' ||
          project.yearNumber === year;

        const matchesMonth =
          month === 'All' ||
          project.monthShort === month;

        const matchesSearch =
          project.name.toLowerCase().includes(searchValue) ||
          project.shortDescription
            .toLowerCase()
            .includes(searchValue) ||
          project.technologies.some((tech) =>
            tech.toLowerCase().includes(searchValue)
          );

        return (
          matchesCategory &&
          matchesYear &&
          matchesMonth &&
          matchesSearch
        );
      })
      .sort((a, b) =>
        b.sortDate.localeCompare(a.sortDate)
      );
  }, [category, year, month, search]);

  const totalProjects = filteredProjects.length;

  const totalPages = Math.ceil(
    totalProjects / PROJECTS_PER_PAGE
  );

  const startIndex =
    (currentPage - 1) * PROJECTS_PER_PAGE;

  const endIndex = Math.min(
    startIndex + PROJECTS_PER_PAGE,
    totalProjects
  );

  const paginatedProjects = useMemo(() => {
    return filteredProjects.slice(
      startIndex,
      startIndex + PROJECTS_PER_PAGE
    );
  }, [filteredProjects, startIndex]);

  const paginationItems = useMemo(() => {
    const items: PaginationItem[] = [];

    if (totalPages <= 7) {
      return Array.from(
        { length: totalPages },
        (_, index) => index + 1
      );
    }

    const pageNumbers = Array.from(
      new Set([
        1,
        2,
        currentPage - 1,
        currentPage,
        currentPage + 1,
        totalPages - 1,
        totalPages,
      ])
    )
      .filter((page) => page >= 1 && page <= totalPages)
      .sort((a, b) => a - b);

    pageNumbers.forEach((page, index) => {
      if (
        index > 0 &&
        page - pageNumbers[index - 1] > 1
      ) {
        items.push('ellipsis');
      }

      items.push(page);
    });

    return items;
  }, [currentPage, totalPages]);

  const scrollToProjectsStart = () => {
    const heading = document.getElementById(
      'projects-heading'
    );

    const section =
      heading?.closest('section') ??
      document.getElementById('project-results');

    if (!section) return;

    const navbarOffset = 64;

    const top = Math.max(
      0,
      section.getBoundingClientRect().top +
        window.scrollY -
        navbarOffset
    );

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const goToPage = (page: number) => {
    if (
      page < 1 ||
      page > totalPages ||
      page === currentPage
    ) {
      return;
    }

    setCurrentPage(page);

    requestAnimationFrame(() => {
      scrollToProjectsStart();
    });
  };

  const resetFilters = () => {
    setCategory('All');
    setYear('All');
    setMonth('All');
    setSearch('');
    setCurrentPage(1);
  };

  const hasActiveFilters =
    category !== 'All' ||
    year !== 'All' ||
    month !== 'All' ||
    search !== '';

  return (
    <section
      aria-label="Browse projects"
      className="relative bg-transparent pb-28 pt-4 text-[#FBDBAF] lg:pb-32"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1720px] px-6 sm:px-10 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            margin: '-80px',
          }}
          transition={{
            duration: 0.55,
            ease: 'easeOut',
          }}
          className="mb-10"
        >
          <div className="rounded-[20px] border border-[#FBDBAF]/12 bg-[#171311]/90 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.14)] sm:p-7">
            <div className="mb-5 flex items-center gap-2">
              <Filter className="h-4 w-4 text-[#F5832E]" />

              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#FBDBAF]/65">
                Filter Projects
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => {
                    setCategory(item);
                    setCurrentPage(1);
                  }}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-300 sm:text-sm ${
                    category === item
                      ? 'border-[#F5832E] bg-[#F5832E] text-[#170C06]'
                      : 'border-[#FBDBAF]/15 bg-[#100D0B] text-[#FBDBAF]/70 hover:border-[#F5832E]/45 hover:text-[#F5832E]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-5 grid gap-3 lg:grid-cols-[180px_180px_minmax(0,1fr)]">
              <div className="relative">
                <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F5832E]" />

                <select
                  aria-label="Filter projects by year"
                  value={year}
                  onChange={(event) => {
                    setYear(
                      event.target.value === 'All'
                        ? 'All'
                        : Number(event.target.value)
                    );
                    setCurrentPage(1);
                  }}
                  className="h-12 w-full appearance-none rounded-xl border border-[#FBDBAF]/15 bg-[#100D0B] pl-10 pr-4 text-sm text-[#FBDBAF] outline-none transition-colors focus-visible:border-[#F5832E]"
                >
                  <option value="All">All Years</option>

                  {years.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative">
                <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F5832E]" />

                <select
                  aria-label="Filter projects by month"
                  value={month}
                  onChange={(event) => {
                    setMonth(event.target.value);
                    setCurrentPage(1);
                  }}
                  className="h-12 w-full appearance-none rounded-xl border border-[#FBDBAF]/15 bg-[#100D0B] pl-10 pr-4 text-sm text-[#FBDBAF] outline-none transition-colors focus-visible:border-[#F5832E]"
                >
                  <option value="All">All Months</option>

                  {months.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F5832E]" />

                <Input
                  type="search"
                  aria-label="Search projects"
                  placeholder="Search projects, technologies, or keywords..."
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setCurrentPage(1);
                  }}
                  className="h-12 rounded-xl border-[#FBDBAF]/15 bg-[#100D0B] pl-10 text-sm text-[#FBDBAF] placeholder:text-[#FBDBAF]/35 focus-visible:border-[#F5832E]/60 focus-visible:ring-[#F5832E]/20"
                />
              </div>
            </div>
          </div>
        </motion.div>

        <div
          id="project-results"
          className="scroll-mt-28"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <p
              aria-live="polite"
              className="font-mono text-xs text-[#FBDBAF]/55"
            >
              {totalProjects > 0 ? (
                <>
                  Showing{' '}
                  <span className="text-[#F5832E]">
                    {startIndex + 1}–{endIndex}
                  </span>{' '}
                  of {totalProjects} projects
                </>
              ) : (
                'Showing 0 projects'
              )}
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#F5832E] transition-colors hover:text-[#FBDBAF]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Filters
              </button>
            )}
          </div>

          {paginatedProjects.length > 0 ? (
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                ease: 'easeOut',
              }}
              className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3"
            >
              {paginatedProjects.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={index}
                />
              ))}
            </motion.div>
          ) : (
            <div className="rounded-[20px] border border-[#FBDBAF]/12 bg-[#171311]/90 px-6 py-16 text-center">
              <Search className="mx-auto h-8 w-8 text-[#F5832E]/65" />

              <h3 className="mt-4 text-lg font-semibold text-[#FBDBAF]">
                No projects found
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#FBDBAF]/60">
                Try a different category, year, month,
                or search term.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-full border border-[#F5832E] bg-[#F5832E] px-5 py-2.5 text-sm font-semibold text-[#170C06] transition-colors hover:bg-[#FFA25E]"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Project pagination"
            className="mt-12 flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#FBDBAF]/15 bg-[#171311] px-3 text-sm font-medium text-[#FBDBAF] transition-colors hover:border-[#F5832E]/50 hover:text-[#F5832E] disabled:cursor-not-allowed disabled:opacity-35 sm:px-4"
            >
              <ChevronLeft className="h-4 w-4" />

              <span className="hidden sm:inline">
                Previous
              </span>
            </button>

            <div className="hidden items-center gap-2 sm:flex">
              {paginationItems.map((item, index) =>
                item === 'ellipsis' ? (
                  <span
                    key={`ellipsis-${index}`}
                    aria-hidden="true"
                    className="flex h-11 w-7 items-center justify-center text-sm text-[#FBDBAF]/45"
                  >
                    ...
                  </span>
                ) : (
                  <button
                    key={item}
                    type="button"
                    onClick={() => goToPage(item)}
                    aria-label={`Go to page ${item}`}
                    aria-current={
                      currentPage === item
                        ? 'page'
                        : undefined
                    }
                    className={`flex h-11 min-w-11 items-center justify-center rounded-xl border px-3 text-sm font-semibold transition-all duration-300 ${
                      currentPage === item
                        ? 'border-[#F5832E] bg-[#F5832E] text-[#170C06] shadow-[0_4px_18px_rgba(245,131,46,0.15)]'
                        : 'border-[#FBDBAF]/15 bg-[#171311] text-[#FBDBAF]/70 hover:border-[#F5832E]/50 hover:text-[#F5832E]'
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>

            <span className="px-3 font-mono text-xs text-[#FBDBAF]/65 sm:hidden">
              Page {currentPage} of {totalPages}
            </span>

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#FBDBAF]/15 bg-[#171311] px-3 text-sm font-medium text-[#FBDBAF] transition-colors hover:border-[#F5832E]/50 hover:text-[#F5832E] disabled:cursor-not-allowed disabled:opacity-35 sm:px-4"
            >
              <span className="hidden sm:inline">
                Next
              </span>

              <ChevronRight className="h-4 w-4" />
            </button>
          </nav>
        )}

        {totalPages > 1 && (
          <p className="mt-5 text-center font-mono text-[11px] text-[#FBDBAF]/40">
            Page {currentPage} of {totalPages}
          </p>
        )}
      </div>
    </section>
  );
}
