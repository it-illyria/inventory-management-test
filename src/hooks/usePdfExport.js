import jsPDF from 'jspdf';
import 'jspdf-autotable';

export const exportTasksToPDF = (tasks, statusFilter = null) => {
    const pdf = new jsPDF();

    // Add title
    pdf.setFontSize(20);
    pdf.text('Task Management Report', 20, 20);

    // Add generation date
    pdf.setFontSize(10);
    pdf.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 30);

    // Add filter info if applicable
    if (statusFilter) {
        pdf.text(`Filtered by status: ${statusFilter}`, 20, 36);
    }

    // Strip HTML tags from notes
    const stripHtml = (html) => {
        if (!html) return '';
        const tmp = document.createElement('div');
        tmp.innerHTML = html;
        return tmp.textContent || tmp.innerText || '';
    };

    // Prepare table data
    const tableData = tasks.map(task => [
        task.id,
        task.title,
        task.category,
        task.assignedTo,
        task.status.charAt(0).toUpperCase() + task.status.slice(1),
        stripHtml(task.notes)
    ]);

    // Add table
    pdf.autoTable({
        head: [['ID', 'Task Title', 'Category', 'Assigned To', 'Status', 'Notes']],
        body: tableData,
        startY: statusFilter ? 45 : 40,
        styles: {
            fontSize: 8,
            cellPadding: 3,
        },
        headStyles: {
            fillColor: [66, 139, 202],
            textColor: 255,
            fontSize: 9,
        },
        columnStyles: {
            0: { cellWidth: 15 },
            1: { cellWidth: 40 },
            2: { cellWidth: 25 },
            3: { cellWidth: 30 },
            4: { cellWidth: 25 },
            5: { cellWidth: 50 },
        },
        margin: { left: 20, right: 20 },
    });

    // Add summary
    const finalY = pdf.lastAutoTable.finalY || 40;
    pdf.setFontSize(10);
    pdf.text(`Total tasks: ${tasks.length}`, 20, finalY + 15);

    // Save the PDF
    const fileName = statusFilter
        ? `tasks_${statusFilter}_${new Date().toISOString().split('T')[0]}.pdf`
        : `tasks_${new Date().toISOString().split('T')[0]}.pdf`;

    pdf.save(fileName);
};
