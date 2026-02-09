$(document).on('click', '.tree-menu .has-child > a', function (e) {
    e.preventDefault();

    const parentLi = $(this).parent();
    parentLi.toggleClass('open');
    parentLi.children('ul.submenu').slideToggle(200);
});

fetch('/api/menu_tree', {
    method: 'GET',
    headers: {
        'Authorization': 'Bearer ' + cookie['access_token']
    }
})
.then(res => res.json())
.then(data => {
    if (data.message === 'Token_Expired' ||
        data.message === 'Token_tidak_ada' ||
        data.message === 'Token_tidak_valid') {
        window.location.href = '/logout';
        return;
    }

    let html = '';

    data.forEach(m1 => {
        const hasLv2 = m1.menu2 && m1.menu2.length > 0;

        html += `<li ${hasLv2 ? 'class="has-child"' : ''}>
                    <a href="${hasLv2 ? '#' : m1.url}">${m1.name}</a>`;

        if (hasLv2) {
            html += `<ul class="submenu">`;

            m1.menu2.forEach(m2 => {
                const hasLv3 = m2.menu3 && m2.menu3.length > 0;

                html += `<li ${hasLv3 ? 'class="has-child"' : ''}>
                            <a href="${hasLv3 ? '#' : m2.url}">${m2.name}</a>`;

                if (hasLv3) {
                    html += `<ul class="submenu">`;

                    m2.menu3.forEach(m3 => {
                        const hasLv4 = m3.menu4 && m3.menu4.length > 0;

                        html += `<li ${hasLv4 ? 'class="has-child"' : ''}>
                                    <a href="${hasLv4 ? '#' : m3.url}">${m3.name}</a>`;

                        if (hasLv4) {
                            html += `<ul class="submenu">`;

                            m3.menu4.forEach(m4 => {
                                html += `<li>
                                            <a href="${m4.url}">${m4.name}</a>
                                         </li>`;
                            });

                            html += `</ul>`;
                        }

                        html += `</li>`;
                    });

                    html += `</ul>`;
                }

                html += `</li>`;
            });

            html += `</ul>`;
        }

        html += `</li>`;
    });

    html += `<li><a onclick="logout()">&#8592; Logout</a></li>`;

    $('#panel_menu').html(html);
})
.catch(err => console.error(err));