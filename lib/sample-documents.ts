import { DocumentFile } from "@/components/document-viewer/file-list"

export const sampleDocuments: DocumentFile[] = [
  {
    id: "1",
    name: "Annual Report 2024.pdf",
    type: "pdf",
    size: "2.4 MB",
    // Using a more reliable public PDF that allows iframe embedding
    url: "https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table-word.pdf",
  },
  {
    id: "2",
    name: "readme.txt",
    type: "text",
    size: "4 KB",
    content: `# Document Viewer Application

Welcome to the Document Viewer!

This application allows you to view multiple file types directly in your browser:

## Supported Formats:
- PDF Documents (.pdf)
- Text Files (.txt)
- Word Documents (.doc, .docx)
- PowerPoint Presentations (.ppt, .pptx)
- CSV Files (.csv)
- Excel Spreadsheets (.xlsx)
- Images (.jpg, .png, .gif, .webp)
- Videos (.mp4, .webm)

## Features:
1. Clean, modern interface
2. Dark mode support
3. Responsive design
4. Fast file switching
5. Sidebar navigation
6. Remote URL support (MinIO, S3, CDN)

## Getting Started:
Simply click on any file in the sidebar to preview it.
The viewer will automatically detect the file type and
display it using the appropriate viewer.

For remote files (MinIO/S3), the viewer will fetch the
content automatically — no upload needed.

---
Created with Next.js and Tailwind CSS
Version 1.1.0`,
  },
  {
    id: "3",
    name: "Project Proposal.doc",
    type: "doc",
    size: "156 KB",
    content: `
      <h1 style="font-size: 1.75rem; font-weight: bold; margin-bottom: 1rem;">Project Proposal</h1>
      <h2 style="font-size: 1.25rem; font-weight: 600; margin-top: 1.5rem; margin-bottom: 0.75rem; color: #a3a3a3;">Executive Summary</h2>
      <p style="margin-bottom: 1rem; line-height: 1.7;">This proposal outlines the development of a comprehensive document management system designed to streamline organizational workflows and improve document accessibility across all departments.</p>
      
      <h2 style="font-size: 1.25rem; font-weight: 600; margin-top: 1.5rem; margin-bottom: 0.75rem; color: #a3a3a3;">Objectives</h2>
      <ul style="list-style-type: disc; padding-left: 1.5rem; margin-bottom: 1rem;">
        <li style="margin-bottom: 0.5rem;">Implement a centralized document repository</li>
        <li style="margin-bottom: 0.5rem;">Enable real-time collaboration features</li>
        <li style="margin-bottom: 0.5rem;">Provide advanced search capabilities</li>
        <li style="margin-bottom: 0.5rem;">Ensure enterprise-grade security</li>
      </ul>
      
      <h2 style="font-size: 1.25rem; font-weight: 600; margin-top: 1.5rem; margin-bottom: 0.75rem; color: #a3a3a3;">Timeline</h2>
      <p style="margin-bottom: 1rem; line-height: 1.7;"><strong>Phase 1:</strong> Requirements gathering and analysis (4 weeks)</p>
      <p style="margin-bottom: 1rem; line-height: 1.7;"><strong>Phase 2:</strong> Design and prototyping (6 weeks)</p>
      <p style="margin-bottom: 1rem; line-height: 1.7;"><strong>Phase 3:</strong> Development and testing (12 weeks)</p>
      <p style="margin-bottom: 1rem; line-height: 1.7;"><strong>Phase 4:</strong> Deployment and training (4 weeks)</p>
      
      <h2 style="font-size: 1.25rem; font-weight: 600; margin-top: 1.5rem; margin-bottom: 0.75rem; color: #a3a3a3;">Budget</h2>
      <p style="margin-bottom: 1rem; line-height: 1.7;">Total estimated budget: <strong>$250,000</strong></p>
    `,
  },
  {
    id: "4",
    name: "Q4 Presentation.ppt",
    type: "ppt",
    size: "3.2 MB",
    content: `
      <h1 style="font-size: 2rem; font-weight: bold;">Q4 2024 Review</h1>
      <p style="font-size: 1.25rem; color: #a3a3a3; margin-top: 1rem;">Company Performance Overview</p>
    ---SLIDE---
      <h2 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 1rem;">Key Highlights</h2>
      <ul style="text-align: left; font-size: 1.125rem; line-height: 2;">
        <li>Revenue increased by 23%</li>
        <li>Customer base grew to 50,000+</li>
        <li>Launched 3 new products</li>
        <li>Expanded to 5 new markets</li>
      </ul>
    ---SLIDE---
      <h2 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 1rem;">Financial Summary</h2>
      <p style="font-size: 3rem; font-weight: bold; color: #22c55e;">$12.4M</p>
      <p style="font-size: 1.125rem; color: #a3a3a3;">Total Q4 Revenue</p>
    ---SLIDE---
      <h2 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 1rem;">Looking Ahead</h2>
      <p style="font-size: 1.125rem; line-height: 1.8; max-width: 600px;">Q1 2025 focuses on product innovation, market expansion in APAC, and enhancing our customer success programs.</p>
    ---SLIDE---
      <h1 style="font-size: 2rem; font-weight: bold;">Thank You!</h1>
      <p style="font-size: 1.125rem; color: #a3a3a3; margin-top: 1rem;">Questions?</p>
    `,
  },
  {
    id: "5",
    name: "sales_data.csv",
    type: "csv",
    size: "28 KB",
    content: `Product,Q1 Sales,Q2 Sales,Q3 Sales,Q4 Sales,Total
Widget A,12500,15200,14800,18900,61400
Widget B,8900,9200,11500,13200,42800
Widget C,22100,24500,26800,29100,102500
Widget D,5600,6100,5900,7200,24800
Widget E,18300,19800,21200,23500,82800
Widget F,3200,3800,4100,4900,16000
Widget G,15600,16200,17800,19500,69100
Widget H,9800,10500,11200,12800,44300
Widget I,7200,7800,8400,9100,32500
Widget J,11400,12100,13500,14800,51800`,
  },
  {
    id: "6",
    name: "budget_2024.xlsx",
    type: "excel",
    size: "45 KB",
    content: `Department\tQ1 Budget\tQ2 Budget\tQ3 Budget\tQ4 Budget\tAnnual Total
Engineering\t$450,000\t$475,000\t$490,000\t$520,000\t$1,935,000
Marketing\t$180,000\t$200,000\t$220,000\t$280,000\t$880,000
Sales\t$320,000\t$340,000\t$360,000\t$400,000\t$1,420,000
Operations\t$150,000\t$155,000\t$160,000\t$170,000\t$635,000
HR\t$95,000\t$98,000\t$100,000\t$105,000\t$398,000
Finance\t$85,000\t$88,000\t$90,000\t$95,000\t$358,000
Legal\t$120,000\t$125,000\t$130,000\t$140,000\t$515,000
IT\t$280,000\t$290,000\t$310,000\t$340,000\t$1,220,000`,
  },
  {
    id: "7",
    name: "team_photo.jpg",
    type: "image",
    size: "1.8 MB",
    url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80",
  },
  {
    id: "8",
    name: "office_tour.mp4",
    type: "video",
    size: "24 MB",
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: "9",
    name: "landscape.png",
    type: "image",
    size: "2.1 MB",
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
  },
  {
    id: "10",
    name: "config.json",
    type: "code",
    size: "1 KB",
    content: `{
  "name": "document-viewer",
  "version": "1.1.0",
  "settings": {
    "theme": "dark",
    "language": "en",
    "autoSave": true,
    "maxFileSize": "50MB",
    "remoteUrls": true,
    "supportedFormats": [
      "pdf", "doc", "docx", "txt", "csv", "xlsx",
      "ppt", "pptx", "jpg", "png", "gif", "mp4", "webm"
    ]
  },
  "features": {
    "search": true,
    "remoteDocuments": true,
    "annotations": true,
    "sharing": true,
    "export": true
  }
}`,
  },
  {
    id: "11",
    name: "product_demo.mp4",
    type: "video",
    size: "18 MB",
    url: "https://www.w3schools.com/html/movie.mp4",
  },
  {
    id: "12",
    name: "architecture.png",
    type: "image",
    size: "890 KB",
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
  },
]
