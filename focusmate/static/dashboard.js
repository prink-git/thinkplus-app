async function loadChart(){
    const res = await fetch('/chart_data');
    const data = await res.json();
    const ctx = document.getElementById('sessionChart').getContext('2d');
    new Chart(ctx,{
        type:'bar',
        data:{
            labels:Object.keys(data.day_counts),
            datasets:[{
                label:'Focus Sessions',
                data:Object.values(data.day_counts),
                backgroundColor:'rgba(255, 200, 0, 0.7)'
            }]
        }
    });
    const statsRes = await fetch('/stats');
    const statsData = await statsRes.json();
    document.getElementById('ai-insight').innerText = statsData.insights;
}

function exportCSV(){window.location.href='/export_csv';}
function exportPDF(){window.location.href='/export_pdf';}

document.getElementById('theme-toggle').addEventListener('click', async()=>{
    document.body.classList.toggle('dark-mode');
    const theme = document.body.classList.contains('dark-mode')?'dark':'light';
    await fetch('/toggle_theme',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({theme})
    });
});

loadChart();
