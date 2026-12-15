import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../App';

function renderApp(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('LearnPath grader journeys', () => {
  it('shows sample courses and states that the prototype has not been evaluated', () => {
    renderApp('/');

    expect(screen.getByRole('heading', { name: 'My Courses' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Human-Computer Interaction' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Introduction to Databases' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Distributed Systems' })).toBeInTheDocument();
    expect(screen.getByText('Prototype')).toBeInTheDocument();
    expect(
      screen.getByText(/not the University of Edinburgh Learn platform, and it has not been evaluated with students/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Interactive coursework prototype/)).toBeInTheDocument();
  });

  it('finds the Week 4 lecture slides from My Courses', async () => {
    const user = userEvent.setup();
    renderApp('/');

    await user.click(screen.getByRole('link', { name: 'Human-Computer Interaction' }));
    expect(await screen.findByRole('heading', { name: 'Human-Computer Interaction' })).toBeInTheDocument();
    expect(screen.getAllByText('Dr Morgan Ellis').length).toBeGreaterThan(0);

    const courseNav = screen.getByRole('navigation', { name: 'Course sections' });
    await user.click(within(courseNav).getByRole('link', { name: 'Lecture Materials' }));
    const week4 = await screen.findByRole('button', { name: /Week 4/ });
    expect(week4).toHaveAttribute('aria-expanded', 'false');

    await user.click(week4);
    expect(week4).toHaveAttribute('aria-expanded', 'true');

    await user.click(
      screen.getByRole('link', { name: /Lecture slides: Prototyping and User-Centred Design/ }),
    );

    expect(
      await screen.findByRole('heading', { name: 'Lecture slides: Prototyping and User-Centred Design' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Sample document preview/)).toBeInTheDocument();
    expect(within(courseNav).getByRole('link', { name: 'Lecture Materials' })).toHaveAttribute('aria-current', 'page');

    const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' });
    expect(within(breadcrumb).getByRole('link', { name: 'My Courses' })).toBeInTheDocument();
    expect(within(breadcrumb).getByRole('link', { name: 'Week 4' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Back to Week 4' }));
    expect(
      await screen.findByRole('link', { name: /Lecture slides: Prototyping and User-Centred Design/ }),
    ).toBeVisible();
  });

  it('keeps assessment requirements, the current deadline and an in-person delivery together', async () => {
    const user = userEvent.setup();
    renderApp('/courses/hci/overview');

    const courseNav = screen.getByRole('navigation', { name: 'Course sections' });
    await user.click(within(courseNav).getByRole('link', { name: 'Assignments' }));
    await user.click(await screen.findByRole('link', { name: /Coursework 2: Design Pictorial/ }));

    expect(await screen.findByRole('heading', { name: 'Coursework 2: Design Pictorial' })).toBeInTheDocument();
    const current = screen.getByRole('region', { name: 'Current deadline' });
    expect(current).toHaveTextContent('Thursday 18 December 2026, 16:00');
    expect(current).not.toHaveTextContent('Friday 11 December 2026');
    const previous = screen.getByRole('region', { name: /Previous deadline/ });
    expect(previous).toHaveTextContent('Friday 11 December 2026, 12:00');
    expect(previous).toHaveTextContent('Do not use');
    expect(screen.getByRole('heading', { name: 'Requirements' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Marking rubric' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Online hand-in' })).toBeInTheDocument();
    expect(screen.getByText(/Not submitted — demo state/)).toBeInTheDocument();
    expect(document.querySelector('input[type="file"]')).toBeNull();

    await user.click(screen.getByRole('link', { name: 'See deadline announcement' }));
    expect(await screen.findByRole('heading', { name: 'Coursework 2 deadline has changed' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Current deadline' })).toHaveTextContent('Thursday 18 December 2026');

    await user.click(screen.getByRole('link', { name: 'Back to Coursework 2: Design Pictorial' }));
    expect(await screen.findByRole('heading', { name: 'Coursework 2: Design Pictorial' })).toBeInTheDocument();

    await user.click(within(screen.getByRole('navigation', { name: 'Course sections' })).getByRole('link', { name: 'Assignments' }));
    await user.click(await screen.findByRole('link', { name: /Seminar presentation/ }));

    expect(await screen.findByRole('heading', { name: 'Seminar presentation' })).toBeInTheDocument();
    expect(screen.getByText('Appleton Tower, Room 5.04 (sample room)')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'In-person delivery' })).toBeInTheDocument();
    expect(screen.getByText(/no file hand-in/i)).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Online hand-in' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /upload/i })).not.toBeInTheDocument();
    expect(document.querySelector('input[type="file"]')).toBeNull();
  });

  it('opens a Week 4 reading in a simulated library and returns to the course', async () => {
    const user = userEvent.setup();
    renderApp('/courses/hci/materials?week=week-4');

    await user.click(
      screen.getByRole('link', { name: /Interaction Design: Beyond Human-Computer Interaction/ }),
    );

    expect(
      await screen.findByRole('heading', { name: 'Interaction Design: Beyond Human-Computer Interaction' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Jenny Preece, Helen Sharp and Yvonne Rogers')).toBeInTheDocument();
    expect(screen.getByText('University Library — simulated')).toBeInTheDocument();
    expect(screen.getByText(/Human-Computer Interaction · Week 4/)).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Open simulated library view' }));
    expect(await screen.findByText('Simulated library catalogue')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Interaction Design: Beyond Human-Computer Interaction' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Jenny Preece, Helen Sharp and Yvonne Rogers')).toBeInTheDocument();
    expect(screen.getByText('University Library — simulated')).toBeInTheDocument();
    expect(screen.getByText(/not the University of Edinburgh Library/i)).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Return to HCI Week 4 reading' }));
    expect(await screen.findByRole('link', { name: 'Open simulated library view' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Interaction Design: Beyond Human-Computer Interaction' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Back to Week 4' }));
    expect(
      await screen.findByRole('link', { name: /Lecture slides: Prototyping and User-Centred Design/ }),
    ).toBeVisible();
  });

  it('opens the other course workspaces', async () => {
    const user = userEvent.setup();
    renderApp('/');

    await user.click(screen.getByRole('link', { name: 'Introduction to Databases' }));
    expect(await screen.findByRole('heading', { name: 'Introduction to Databases' })).toBeInTheDocument();
    expect(screen.getAllByText('Dr Priya Shah').length).toBeGreaterThan(0);

    const courseNav = screen.getByRole('navigation', { name: 'Course sections' });
    await user.click(within(courseNav).getByRole('link', { name: 'Lecture Materials' }));
    await user.click(await screen.findByRole('button', { name: /Week 1/ }));
    await user.click(screen.getByRole('link', { name: /Lecture slides: The relational model/ }));
    expect(await screen.findByRole('heading', { name: 'Lecture slides: The relational model' })).toBeInTheDocument();

    await user.click(within(screen.getByRole('navigation', { name: 'Site' })).getByRole('link', { name: 'My Courses' }));
    await user.click(await screen.findByRole('link', { name: 'Distributed Systems' }));
    expect(await screen.findByRole('heading', { name: 'Distributed Systems' })).toBeInTheDocument();
    expect(screen.getAllByText('Dr Elena Markov').length).toBeGreaterThan(0);

    await user.click(within(screen.getByRole('navigation', { name: 'Course sections' })).getByRole('link', { name: 'More Resources' }));
    expect(await screen.findByRole('heading', { name: 'Consistency glossary' })).toBeInTheDocument();
  });

  it('renders deep links that a refresh would request', () => {
    const { unmount } = renderApp(
      '/courses/hci/materials/week-4/resources/hci-week-4-slides',
    );
    expect(
      screen.getByRole('heading', { name: 'Lecture slides: Prototyping and User-Centred Design' }),
    ).toBeInTheDocument();
    unmount();

    renderApp('/library-demo/hci/hci-week-4-reading');
    expect(screen.getByRole('link', { name: 'Return to HCI Week 4 reading' })).toBeInTheDocument();
    expect(screen.getByText('University Library — simulated')).toBeInTheDocument();
  });

  it('explains when a route is not in the prototype', () => {
    renderApp('/courses/missing/overview');
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to My Courses' })).toBeInTheDocument();
  });
});
