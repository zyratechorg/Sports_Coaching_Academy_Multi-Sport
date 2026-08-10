document.addEventListener('DOMContentLoaded', () => {
    
    // --- Tab Switching Logic ---
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');
    const pageTitle = document.getElementById('page-title');

    tabLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all links and contents
            tabLinks.forEach(l => l.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked link and corresponding content
            link.classList.add('active');
            const targetId = link.getAttribute('data-tab');
            document.getElementById(targetId).classList.add('active');
            
            // Update title
            pageTitle.textContent = 'Dashboard ' + link.textContent.trim().split(' ')[1];
            
            // Close mobile sidebar if open
            const sidebar = document.getElementById('sidebar');
            if(window.innerWidth <= 768) {
                sidebar.classList.remove('open');
            }
        });
    });

    // --- Mobile Sidebar Toggle ---
    const sidebarToggle = document.getElementById('sidebar-toggle');
    if(sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('open');
        });
    }

    // --- Mock Data Population ---
    
    // 1. Schedule Data
    const scheduleData = [
        { date: 'Aug 10', time: '18:00', sport: 'Basketball', coach: 'S. Williams', location: 'Main Court' },
        { date: 'Aug 12', time: '17:30', sport: 'Fitness', coach: 'D. Chen', location: 'Gym A' },
        { date: 'Aug 14', time: '18:00', sport: 'Basketball', coach: 'S. Williams', location: 'Main Court' }
    ];

    const upcomingTbody = document.getElementById('upcoming-schedule-tbody');
    const fullTbody = document.getElementById('full-schedule-tbody');

    if(upcomingTbody && fullTbody) {
        scheduleData.forEach((item, index) => {
            const row = `
                <tr>
                    <td>${item.date}</td>
                    <td>${item.time}</td>
                    <td><span class="badge">${item.sport}</span></td>
                    <td>${item.location}</td>
                </tr>
            `;
            if(index < 2) upcomingTbody.innerHTML += row; // Show only 2 in overview
            
            const fullRow = `
                <tr>
                    <td>${item.date}</td>
                    <td>${item.time}</td>
                    <td><span class="badge">${item.sport}</span></td>
                    <td>${item.coach}</td>
                    <td>${item.location}</td>
                </tr>
            `;
            fullTbody.innerHTML += fullRow;
        });
    }

    // 2. Coach Notes Data
    const notesData = [
        { date: 'Aug 05', coach: 'Sarah Williams', title: 'Great defensive positioning today', content: 'John, your lateral movement has improved significantly. Keep working on the slide drills we discussed to maintain that speed during the 4th quarter.' },
        { date: 'Jul 28', coach: 'David Chen', title: 'Strength Assessment Results', content: 'Your core strength metrics are up 15% from last month. This is translating well to your explosiveness on the court. Next week we increase resistance.' }
    ];

    const notesContainer = document.getElementById('notes-container');
    if(notesContainer) {
        notesData.forEach(note => {
            notesContainer.innerHTML += `
                <div class="card glass" style="padding: 20px;">
                    <div class="flex justify-between items-center mb-1">
                        <div style="font-weight: 600; color: var(--accent-orange);">Coach ${note.coach}</div>
                        <div style="font-size: 0.8rem; color: var(--text-secondary);">${note.date}</div>
                    </div>
                    <h4 style="margin-bottom: 10px; font-size: 1.1rem;">${note.title}</h4>
                    <p style="color: var(--text-secondary);">${note.content}</p>
                </div>
            `;
        });
    }

    // 3. Tournaments Data
    const tournamentsData = [
        { name: 'Summer Regional Qualifiers', sport: 'Basketball', date: 'Aug 25 - Aug 27', status: 'Registration Open', type: 'primary' },
        { name: 'City Sprint Meet', sport: 'Athletics', date: 'Sep 10', status: 'Upcoming', type: 'outline' }
    ];

    const tournamentsContainer = document.getElementById('tournaments-container');
    if(tournamentsContainer) {
        tournamentsData.forEach(tourney => {
            tournamentsContainer.innerHTML += `
                <div class="card glass" style="padding: 20px;">
                    <div class="badge" style="margin-bottom: 10px; background: ${tourney.type === 'primary' ? 'var(--accent-orange)' : 'var(--text-secondary)'}">${tourney.status}</div>
                    <h3 style="margin-bottom: 5px;">${tourney.name}</h3>
                    <p style="color: var(--text-secondary); margin-bottom: 5px;">Sport: ${tourney.sport}</p>
                    <p style="color: var(--text-secondary); margin-bottom: 20px;">Date: ${tourney.date}</p>
                    <button class="btn btn-${tourney.type}" style="width: 100%;">View Details</button>
                </div>
            `;
        });
    }

});
