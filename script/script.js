// Enhanced Employee Records Management System
class EmployeeManager {
    constructor() {
        this.records = [
            // IT Department (10 employees)
            {id: 1, firstName: "John", lastName: "Doe", age: 25, email: "john@example.com", department: "IT", phone: "123-456-7890", status: "active", hireDate: "2023-01-15", salary: 75000},
            {id: 2, firstName: "Alice", lastName: "Brown", age: 30, email: "alice@example.com", department: "IT", phone: "123-456-7892", status: "active", hireDate: "2022-08-20", salary: 82000},
            {id: 3, firstName: "Ivy", lastName: "Martin", age: 24, email: "ivy@example.com", department: "IT", phone: "123-456-7800", status: "active", hireDate: "2023-03-10", salary: 68000},
            {id: 4, firstName: "Steve", lastName: "Davis", age: 28, email: "steve@example.com", department: "IT", phone: "123-456-7810", status: "active", hireDate: "2022-11-05", salary: 78000},
            {id: 5, firstName: "Zane", lastName: "Johnson", age: 35, email: "zane@example.com", department: "IT", phone: "123-456-7817", status: "active", hireDate: "2021-06-15", salary: 95000},
            {id: 6, firstName: "Jessica", lastName: "Mitchell", age: 34, email: "jessica@example.com", department: "IT", phone: "123-456-7827", status: "active", hireDate: "2022-02-28", salary: 88000},
            {id: 7, firstName: "Tom", lastName: "Hernandez", age: 34, email: "tom@example.com", department: "IT", phone: "123-456-7837", status: "active", hireDate: "2021-09-12", salary: 85000},
            {id: 8, firstName: "Daniel", lastName: "Wilson", age: 34, email: "daniel@example.com", department: "IT", phone: "123-456-7847", status: "active", hireDate: "2022-05-18", salary: 82000},
            {id: 9, firstName: "Marcus", lastName: "Thompson", age: 29, email: "marcus@example.com", department: "IT", phone: "123-456-7860", status: "active", hireDate: "2023-01-30", salary: 72000},
            {id: 10, firstName: "Sophia", lastName: "Chen", age: 27, email: "sophia@example.com", department: "IT", phone: "123-456-7861", status: "active", hireDate: "2022-12-03", salary: 75000},

            // HR Department (10 employees)
            {id: 11, firstName: "Jane", lastName: "Smith", age: 28, email: "jane@example.com", department: "HR", phone: "123-456-7891", status: "active", hireDate: "2022-07-14", salary: 65000},
            {id: 12, firstName: "Jack", lastName: "White", age: 36, email: "jack@example.com", department: "HR", phone: "123-456-7801", status: "active", hireDate: "2021-04-22", salary: 72000},
            {id: 13, firstName: "Tina", lastName: "Lopez", age: 30, email: "tina@example.com", department: "HR", phone: "123-456-7811", status: "active", hireDate: "2022-10-08", salary: 68000},
            {id: 14, firstName: "Amber", lastName: "Walker", age: 24, email: "amber@example.com", department: "HR", phone: "123-456-7818", status: "active", hireDate: "2023-02-15", salary: 58000},
            {id: 15, firstName: "Kevin", lastName: "Garcia", age: 32, email: "kevin@example.com", department: "HR", phone: "123-456-7828", status: "active", hireDate: "2021-11-30", salary: 70000},
            {id: 16, firstName: "Uma", lastName: "Martinez", age: 32, email: "uma@example.com", department: "HR", phone: "123-456-7838", status: "active", hireDate: "2022-03-25", salary: 69000},
            {id: 17, firstName: "Eleanor", lastName: "Hughes", age: 29, email: "eleanor@example.com", department: "HR", phone: "123-456-7848", status: "active", hireDate: "2022-09-17", salary: 65000},
            {id: 18, firstName: "Ryan", lastName: "Foster", age: 31, email: "ryan@example.com", department: "HR", phone: "123-456-7862", status: "active", hireDate: "2021-08-05", salary: 71000},
            {id: 19, firstName: "Maya", lastName: "Patel", age: 26, email: "maya@example.com", department: "HR", phone: "123-456-7863", status: "active", hireDate: "2023-04-12", salary: 60000},
            {id: 20, firstName: "Lucas", lastName: "Reed", age: 33, email: "lucas@example.com", department: "HR", phone: "123-456-7864", status: "active", hireDate: "2022-01-20", salary: 73000},

            // Finance Department (10 employees)
            {id: 21, firstName: "Karen", lastName: "Harris", age: 28, email: "karen@example.com", department: "Finance", phone: "123-456-7802", status: "active", hireDate: "2022-06-10", salary: 70000},
            {id: 22, firstName: "Ursula", lastName: "Miller", age: 34, email: "ursula@example.com", department: "Finance", phone: "123-456-7812", status: "active", hireDate: "2021-03-15", salary: 85000},
            {id: 23, firstName: "Brandon", lastName: "Young", age: 26, email: "brandon@example.com", department: "Finance", phone: "123-456-7819", status: "active", hireDate: "2023-01-08", salary: 62000},
            {id: 24, firstName: "Laura", lastName: "Robinson", age: 29, email: "laura@example.com", department: "Finance", phone: "123-456-7829", status: "active", hireDate: "2022-08-30", salary: 68000},
            {id: 25, firstName: "Victor", lastName: "Jackson", age: 30, email: "victor@example.com", department: "Finance", phone: "123-456-7839", status: "active", hireDate: "2021-12-12", salary: 72000},
            {id: 26, firstName: "Felix", lastName: "Keller", age: 31, email: "felix@example.com", department: "Finance", phone: "123-456-7849", status: "active", hireDate: "2022-04-18", salary: 75000},
            {id: 27, firstName: "Olivia", lastName: "Sanders", age: 28, email: "olivia@example.com", department: "Finance", phone: "123-456-7865", status: "active", hireDate: "2022-11-25", salary: 67000},
            {id: 28, firstName: "Nathan", lastName: "Brooks", age: 35, email: "nathan@example.com", department: "Finance", phone: "123-456-7866", status: "active", hireDate: "2021-07-03", salary: 90000},
            {id: 29, firstName: "Emma", lastName: "Cooper", age: 30, email: "emma.cooper@example.com", department: "Finance", phone: "123-456-7867", status: "active", hireDate: "2022-05-20", salary: 73000},
            {id: 30, firstName: "James", lastName: "Riley", age: 32, email: "james@example.com", department: "Finance", phone: "123-456-7868", status: "active", hireDate: "2021-10-14", salary: 78000},

            // Marketing Department (10 employees)
            {id: 31, firstName: "Bob", lastName: "Johnson", age: 35, email: "bob@example.com", department: "Marketing", phone: "123-456-7893", status: "active", hireDate: "2021-05-28", salary: 80000},
            {id: 32, firstName: "Leo", lastName: "Clark", age: 34, email: "leo@example.com", department: "Marketing", phone: "123-456-7803", status: "active", hireDate: "2022-02-10", salary: 82000},
            {id: 33, firstName: "Vince", lastName: "Moore", age: 37, email: "vince@example.com", department: "Marketing", phone: "123-456-7813", status: "active", hireDate: "2021-01-15", salary: 95000},
            {id: 34, firstName: "Catherine", lastName: "Parker", age: 33, email: "catherine@example.com", department: "Marketing", phone: "123-456-7820", status: "active", hireDate: "2022-07-22", salary: 78000},
            {id: 35, firstName: "Michael", lastName: "Gonzalez", age: 35, email: "michael@example.com", department: "Marketing", phone: "123-456-7830", status: "active", hireDate: "2021-08-30", salary: 85000},
            {id: 36, firstName: "Will", lastName: "Roberts", age: 28, email: "will@example.com", department: "Marketing", phone: "123-456-7840", status: "active", hireDate: "2022-12-05", salary: 72000},
            {id: 37, firstName: "Isabella", lastName: "Price", age: 29, email: "isabella@example.com", department: "Marketing", phone: "123-456-7869", status: "active", hireDate: "2022-09-18", salary: 75000},
            {id: 38, firstName: "Andrew", lastName: "Bell", age: 31, email: "andrew@example.com", department: "Marketing", phone: "123-456-7870", status: "active", hireDate: "2021-11-08", salary: 80000},
            {id: 39, firstName: "Victoria", lastName: "Gray", age: 27, email: "victoria@example.com", department: "Marketing", phone: "123-456-7871", status: "active", hireDate: "2023-03-25", salary: 68000},
            {id: 40, firstName: "Tyler", lastName: "Ward", age: 36, email: "tyler@example.com", department: "Marketing", phone: "123-456-7872", status: "active", hireDate: "2021-04-12", salary: 88000},

            // Sales Department (10 employees)
            {id: 41, firstName: "Charlie", lastName: "Lee", age: 27, email: "charlie@example.com", department: "Sales", phone: "123-456-7894", status: "active", hireDate: "2022-10-15", salary: 65000},
            {id: 42, firstName: "Mia", lastName: "Lewis", age: 29, email: "mia@example.com", department: "Sales", phone: "123-456-7804", status: "active", hireDate: "2022-03-28", salary: 68000},
            {id: 43, firstName: "Wendy", lastName: "Taylor", age: 32, email: "wendy@example.com", department: "Sales", phone: "123-456-7814", status: "active", hireDate: "2021-09-20", salary: 75000},
            {id: 44, firstName: "Daniel", lastName: "Roberts", age: 31, email: "daniel.roberts@example.com", department: "Sales", phone: "123-456-7821", status: "active", hireDate: "2022-06-12", salary: 72000},
            {id: 45, firstName: "Nina", lastName: "Perez", age: 30, email: "nina.perez@example.com", department: "Sales", phone: "123-456-7831", status: "active", hireDate: "2022-01-25", salary: 70000},
            {id: 46, firstName: "Xena", lastName: "Davies", age: 27, email: "xena@example.com", department: "Sales", phone: "123-456-7841", status: "active", hireDate: "2023-02-08", salary: 62000},
            {id: 47, firstName: "Ethan", lastName: "Murphy", age: 28, email: "ethan@example.com", department: "Sales", phone: "123-456-7873", status: "active", hireDate: "2022-11-30", salary: 65000},
            {id: 48, firstName: "Grace", lastName: "Coleman", age: 33, email: "grace.coleman@example.com", department: "Sales", phone: "123-456-7874", status: "active", hireDate: "2021-07-05", salary: 78000},
            {id: 49, firstName: "Aaron", lastName: "Stewart", age: 30, email: "aaron@example.com", department: "Sales", phone: "123-456-7875", status: "active", hireDate: "2022-04-18", salary: 72000},
            {id: 50, firstName: "Lily", lastName: "Torres", age: 26, email: "lily@example.com", department: "Sales", phone: "123-456-7876", status: "active", hireDate: "2023-01-10", salary: 60000},

            // Operations Department (10 employees)
            {id: 51, firstName: "David", lastName: "Wilson", age: 31, email: "david@example.com", department: "Operations", phone: "123-456-7895", status: "active", hireDate: "2021-12-03", salary: 70000},
            {id: 52, firstName: "Nina", lastName: "Walker", age: 27, email: "nina.walker@example.com", department: "Operations", phone: "123-456-7805", status: "active", hireDate: "2022-08-22", salary: 65000},
            {id: 53, firstName: "Xander", lastName: "Harris", age: 29, email: "xander@example.com", department: "Operations", phone: "123-456-7815", status: "active", hireDate: "2022-05-15", salary: 68000},
            {id: 54, firstName: "Eve", lastName: "Adams", age: 27, email: "eve@example.com", department: "Operations", phone: "123-456-7822", status: "active", hireDate: "2023-03-08", salary: 62000},
            {id: 55, firstName: "Oscar", lastName: "Nguyen", age: 32, email: "oscar.nguyen@example.com", department: "Operations", phone: "123-456-7832", status: "active", hireDate: "2021-10-28", salary: 75000},
            {id: 56, firstName: "Yasmine", lastName: "Edwards", age: 29, email: "yasmine@example.com", department: "Operations", phone: "123-456-7842", status: "active", hireDate: "2022-12-20", salary: 67000},
            {id: 57, firstName: "Connor", lastName: "Ross", age: 34, email: "connor@example.com", department: "Operations", phone: "123-456-7877", status: "active", hireDate: "2021-06-10", salary: 80000},
            {id: 58, firstName: "Zoe", lastName: "Powell", age: 25, email: "zoe@example.com", department: "Operations", phone: "123-456-7878", status: "active", hireDate: "2023-04-05", salary: 58000},
            {id: 59, firstName: "Blake", lastName: "Fisher", age: 31, email: "blake@example.com", department: "Operations", phone: "123-456-7879", status: "active", hireDate: "2022-02-14", salary: 72000},
            {id: 60, firstName: "Aria", lastName: "Butler", age: 28, email: "aria@example.com", department: "Operations", phone: "123-456-7880", status: "active", hireDate: "2022-09-30", salary: 65000},

            // Legal Department (10 employees)
            {id: 61, firstName: "Emma", lastName: "Taylor", age: 26, email: "emma.taylor@example.com", department: "Legal", phone: "123-456-7896", status: "active", hireDate: "2022-07-18", salary: 75000},
            {id: 62, firstName: "Oscar", lastName: "Hall", age: 30, email: "oscar.hall@example.com", department: "Legal", phone: "123-456-7806", status: "active", hireDate: "2021-11-25", salary: 82000},
            {id: 63, firstName: "Yara", lastName: "White", age: 24, email: "yara@example.com", department: "Legal", phone: "123-456-7816", status: "active", hireDate: "2023-02-28", salary: 65000},
            {id: 64, firstName: "Fiona", lastName: "Scott", age: 28, email: "fiona@example.com", department: "Legal", phone: "123-456-7823", status: "active", hireDate: "2022-10-12", salary: 78000},
            {id: 65, firstName: "Paula", lastName: "James", age: 26, email: "paula@example.com", department: "Legal", phone: "123-456-7833", status: "active", hireDate: "2023-01-20", salary: 68000},
            {id: 66, firstName: "Zachary", lastName: "Phillips", age: 33, email: "zachary@example.com", department: "Legal", phone: "123-456-7843", status: "active", hireDate: "2021-08-15", salary: 85000},
            {id: 67, firstName: "Caleb", lastName: "Hayes", age: 29, email: "caleb@example.com", department: "Legal", phone: "123-456-7881", status: "active", hireDate: "2022-04-30", salary: 72000},
            {id: 68, firstName: "Hazel", lastName: "Morgan", age: 32, email: "hazel@example.com", department: "Legal", phone: "123-456-7882", status: "active", hireDate: "2021-12-08", salary: 80000},
            {id: 69, firstName: "Ian", lastName: "Cox", age: 35, email: "ian@example.com", department: "Legal", phone: "123-456-7883", status: "active", hireDate: "2021-03-22", salary: 90000},
            {id: 70, firstName: "Jade", lastName: "Reed", age: 27, email: "jade@example.com", department: "Legal", phone: "123-456-7884", status: "active", hireDate: "2022-06-25", salary: 70000},

            // Product Development Department (10 employees)
            {id: 71, firstName: "Frank", lastName: "Anderson", age: 29, email: "frank@example.com", department: "Product Development", phone: "123-456-7897", status: "active", hireDate: "2022-01-15", salary: 85000},
            {id: 72, firstName: "Paul", lastName: "Allen", age: 31, email: "paul@example.com", department: "Product Development", phone: "123-456-7807", status: "active", hireDate: "2021-09-10", salary: 90000},
            {id: 73, firstName: "George", lastName: "Collins", age: 32, email: "george@example.com", department: "Product Development", phone: "123-456-7824", status: "active", hireDate: "2022-03-05", salary: 88000},
            {id: 74, firstName: "Quincy", lastName: "Sullivan", age: 28, email: "quincy@example.com", department: "Product Development", phone: "123-456-7834", status: "active", hireDate: "2022-11-18", salary: 82000},
            {id: 75, firstName: "Abigail", lastName: "Mitchell", age: 31, email: "abigail@example.com", department: "Product Development", phone: "123-456-7844", status: "active", hireDate: "2021-07-30", salary: 87000},
            {id: 76, firstName: "Max", lastName: "Griffin", age: 30, email: "max@example.com", department: "Product Development", phone: "123-456-7885", status: "active", hireDate: "2022-08-08", salary: 85000},
            {id: 77, firstName: "Ruby", lastName: "Wells", age: 26, email: "ruby@example.com", department: "Product Development", phone: "123-456-7886", status: "active", hireDate: "2023-03-12", salary: 75000},
            {id: 78, firstName: "Owen", lastName: "Stone", age: 33, email: "owen@example.com", department: "Product Development", phone: "123-456-7887", status: "active", hireDate: "2021-05-20", salary: 92000},
            {id: 79, firstName: "Chloe", lastName: "Palmer", age: 28, email: "chloe@example.com", department: "Product Development", phone: "123-456-7888", status: "active", hireDate: "2022-12-10", salary: 80000},
            {id: 80, firstName: "Liam", lastName: "Hunter", age: 34, email: "liam@example.com", department: "Product Development", phone: "123-456-7889", status: "active", hireDate: "2021-02-28", salary: 95000},

            // Customer Support Department (10 employees)
            {id: 81, firstName: "Grace", lastName: "Thomas", age: 32, email: "grace.thomas@example.com", department: "Customer Support", phone: "123-456-7898", status: "active", hireDate: "2021-10-05", salary: 60000},
            {id: 82, firstName: "Quinn", lastName: "Young", age: 32, email: "quinn@example.com", department: "Customer Support", phone: "123-456-7808", status: "active", hireDate: "2022-06-20", salary: 62000},
            {id: 83, firstName: "Hannah", lastName: "Morris", age: 33, email: "hannah@example.com", department: "Customer Support", phone: "123-456-7825", status: "active", hireDate: "2021-12-15", salary: 65000},
            {id: 84, firstName: "Rachel", lastName: "King", age: 31, email: "rachel@example.com", department: "Customer Support", phone: "123-456-7835", status: "active", hireDate: "2022-04-08", salary: 63000},
            {id: 85, firstName: "Benjamin", lastName: "Cameron", age: 30, email: "benjamin@example.com", department: "Customer Support", phone: "123-456-7845", status: "active", hireDate: "2022-09-25", salary: 61000},
            {id: 86, firstName: "Megan", lastName: "Russell", age: 25, email: "megan@example.com", department: "Customer Support", phone: "123-456-7890", status: "active", hireDate: "2023-01-30", salary: 55000},
            {id: 87, firstName: "Jake", lastName: "Warren", age: 29, email: "jake@example.com", department: "Customer Support", phone: "123-456-7891", status: "active", hireDate: "2022-07-12", salary: 60000},
            {id: 88, firstName: "Avery", lastName: "Patterson", age: 27, email: "avery@example.com", department: "Customer Support", phone: "123-456-7892", status: "active", hireDate: "2022-11-08", salary: 58000},
            {id: 89, firstName: "Cole", lastName: "Gibson", age: 31, email: "cole@example.com", department: "Customer Support", phone: "123-456-7893", status: "active", hireDate: "2021-08-22", salary: 64000},
            {id: 90, firstName: "Nora", lastName: "Knight", age: 26, email: "nora@example.com", department: "Customer Support", phone: "123-456-7894", status: "active", hireDate: "2023-02-18", salary: 56000},

            // R&D Department (10 employees)
            {id: 91, firstName: "Henry", lastName: "Moore", age: 33, email: "henry@example.com", department: "R&D", phone: "123-456-7899", status: "active", hireDate: "2021-06-28", salary: 95000},
            {id: 92, firstName: "Rose", lastName: "King", age: 26, email: "rose@example.com", department: "R&D", phone: "123-456-7809", status: "active", hireDate: "2023-01-05", salary: 75000},
            {id: 93, firstName: "Isaac", lastName: "Bennett", age: 29, email: "isaac@example.com", department: "R&D", phone: "123-456-7826", status: "active", hireDate: "2022-08-30", salary: 85000},
            {id: 94, firstName: "Sam", lastName: "Lopez", age: 29, email: "sam@example.com", department: "R&D", phone: "123-456-7836", status: "active", hireDate: "2022-05-12", salary: 82000},
            {id: 95, firstName: "Charlotte", lastName: "Garcia", age: 26, email: "charlotte@example.com", department: "R&D", phone: "123-456-7846", status: "active", hireDate: "2023-03-20", salary: 78000},
            {id: 96, firstName: "Mason", lastName: "Perry", age: 32, email: "mason@example.com", department: "R&D", phone: "123-456-7895", status: "active", hireDate: "2021-11-10", salary: 90000},
            {id: 97, firstName: "Stella", lastName: "Long", age: 30, email: "stella@example.com", department: "R&D", phone: "123-456-7896", status: "active", hireDate: "2022-02-25", salary: 87000},
            {id: 98, firstName: "Diego", lastName: "Wood", age: 28, email: "diego@example.com", department: "R&D", phone: "123-456-7897", status: "active", hireDate: "2022-10-15", salary: 80000},
            {id: 99, firstName: "Violet", lastName: "Barnes", age: 34, email: "violet@example.com", department: "R&D", phone: "123-456-7898", status: "active", hireDate: "2021-04-18", salary: 92000},
            {id: 100, firstName: "Carter", lastName: "Henderson", age: 31, email: "carter@example.com", department: "R&D", phone: "123-456-7899", status: "active", hireDate: "2022-01-12", salary: 88000}
        ];

        // State management
        this.currentPage = 1;
        this.recordsPerPage = 10;
        this.filteredRecords = [...this.records];
        this.currentDepartment = 'all';
        this.currentViewMode = 'table';
        this.searchTerm = '';

        // Initialize
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateStatistics();
        this.renderTable();
        this.updateCurrentTime();
        setInterval(() => this.updateCurrentTime(), 1000);
    }

    setupEventListeners() {
        // Search functionality
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchTerm = e.target.value;
            this.filterRecords();
        });

        // Department filter
        document.querySelectorAll('.dropdown-menu .dropdown-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const departmentName = e.target.textContent.trim();
                document.getElementById('departmentDropdown').textContent = departmentName;
                this.currentDepartment = departmentName === 'All Departments' ? 'all' : departmentName;
                this.filterRecords();
            });
        });

        // View mode toggle
        document.getElementById('tableView').addEventListener('change', () => this.switchViewMode('table'));
        document.getElementById('cardView').addEventListener('change', () => this.switchViewMode('card'));

        // Pagination
        document.getElementById('prevBtn').addEventListener('click', () => this.changePage(-1));
        document.getElementById('nextBtn').addEventListener('click', () => this.changePage(1));

        // Download and refresh
        document.getElementById('downloadBtn').addEventListener('click', () => this.downloadData());
        document.getElementById('refreshBtn').addEventListener('click', () => this.refreshData());
    }

    filterRecords() {
        this.filteredRecords = this.records.filter(record => {
            const matchesSearch = this.searchTerm === '' || 
                record.firstName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                record.lastName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                record.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                record.department.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                record.phone.includes(this.searchTerm) ||
                record.id.toString().includes(this.searchTerm);

            const matchesDepartment = this.currentDepartment === 'all' || 
                                    record.department === this.currentDepartment;

            return matchesSearch && matchesDepartment;
        });

        this.currentPage = 1;
        this.updateStatistics();
        this.renderTable();
    }

    switchViewMode(mode) {
        this.currentViewMode = mode;
        const tableView = document.getElementById('tableView');
        const cardView = document.getElementById('cardView');
        
        if (mode === 'table') {
            tableView.style.display = 'block';
            cardView.style.display = 'none';
        } else {
            tableView.style.display = 'none';
            cardView.style.display = 'block';
        }
        
        this.renderTable();
    }

    renderTable() {
        const startIndex = (this.currentPage - 1) * this.recordsPerPage;
        const endIndex = startIndex + this.recordsPerPage;
        const pageRecords = this.filteredRecords.slice(startIndex, endIndex);

        if (this.currentViewMode === 'table') {
            this.renderTableView(pageRecords);
        } else {
            this.renderCardView(pageRecords);
        }

        this.updatePagination();
        this.showNoResultsMessage();
    }

    renderTableView(pageRecords) {
        const tableBody = document.querySelector('#employeeTable tbody');
        tableBody.innerHTML = '';

        pageRecords.forEach(record => {
            const row = document.createElement('tr');
            row.className = 'fade-in-up';
            row.innerHTML = `
                <td><span class="badge bg-primary">ID-${String(record.id).padStart(3, '0')}</span></td>
                <td><strong>${record.firstName} ${record.lastName}</strong></td>
                <td>${record.age} years</td>
                <td><a href="mailto:${record.email}" class="text-decoration-none">${record.email}</a></td>
                <td><span class="badge department-${record.department.toLowerCase().replace(/\s+/g, '-')}">${record.department}</span></td>
                <td><a href="tel:${record.phone}" class="text-decoration-none">${record.phone}</a></td>
                <td>
                    <button class="btn btn-sm btn-outline-primary" onclick="employeeManager.viewEmployee(${record.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-success" onclick="employeeManager.editEmployee(${record.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });

        document.getElementById('tableInfo').textContent = `Showing ${startIndex + 1} to ${Math.min(endIndex, this.filteredRecords.length)} of ${this.filteredRecords.length}`;
    }

    renderCardView(pageRecords) {
        const cardContainer = document.getElementById('employeeCards');
        cardContainer.innerHTML = '';

        pageRecords.forEach(record => {
            const card = document.createElement('div');
            card.className = 'col-lg-4 col-md-6 mb-3';
            card.innerHTML = `
                <div class="employee-card fade-in-up" onclick="employeeManager.viewEmployee(${record.id})">
                    <div class="employee-avatar">
                        ${record.firstName.charAt(0)}${record.lastName.charAt(0)}
                    </div>
                    <div class="employee-name">${record.firstName} ${record.lastName}</div>
                    <div class="employee-info">
                        <i class="fas fa-envelope me-1"></i>${record.email}
                    </div>
                    <div class="employee-info">
                        <i class="fas fa-phone me-1"></i>${record.phone}
                    </div>
                    <div class="employee-info">
                        <i class="fas fa-birthday-cake me-1"></i>${record.age} years old
                    </div>
                    <div class="employee-department department-${record.department.toLowerCase().replace(/\s+/g, '-')}">
                        ${record.department}
                    </div>
                </div>
            `;
            cardContainer.appendChild(card);
        });
    }

    updateStatistics() {
        document.getElementById('totalEmployees').textContent = this.records.length;
        document.getElementById('totalDepartments').textContent = new Set(this.records.map(r => r.department)).size;
        document.getElementById('avgAge').textContent = Math.round(this.records.reduce((sum, r) => sum + r.age, 0) / this.records.length);
        document.getElementById('filteredCount').textContent = this.filteredRecords.length;
    }

    updatePagination() {
        const totalPages = Math.ceil(this.filteredRecords.length / this.recordsPerPage);
        const startIndex = (this.currentPage - 1) * this.recordsPerPage;
        const endIndex = Math.min(startIndex + this.recordsPerPage, this.filteredRecords.length);

        document.getElementById('prevBtn').disabled = this.currentPage === 1;
        document.getElementById('nextBtn').disabled = this.currentPage === totalPages || totalPages === 0;
        document.getElementById('pageInfo').textContent = `Page ${this.currentPage} of ${totalPages}`;
        document.getElementById('paginationInfo').textContent = `Showing ${startIndex + 1} to ${endIndex} of ${this.filteredRecords.length} entries`;
    }

    changePage(direction) {
        const totalPages = Math.ceil(this.filteredRecords.length / this.recordsPerPage);
        const newPage = this.currentPage + direction;

        if (newPage >= 1 && newPage <= totalPages) {
            this.currentPage = newPage;
            this.renderTable();
        }
    }

    showNoResultsMessage() {
        const noResultsMessage = document.getElementById('noResultsMessage');
        if (this.filteredRecords.length === 0) {
            noResultsMessage.style.display = 'block';
        } else {
            noResultsMessage.style.display = 'none';
        }
    }

    viewEmployee(id) {
        const employee = this.records.find(r => r.id === id);
        if (!employee) return;

        const modalBody = document.getElementById('employeeModalBody');
        modalBody.innerHTML = `
            <div class="row">
                <div class="col-md-6">
                    <h6><i class="fas fa-user me-2"></i>Personal Information</h6>
                    <p><strong>Name:</strong> ${employee.firstName} ${employee.lastName}</p>
                    <p><strong>Age:</strong> ${employee.age} years</p>
                    <p><strong>Email:</strong> <a href="mailto:${employee.email}">${employee.email}</a></p>
                    <p><strong>Phone:</strong> <a href="tel:${employee.phone}">${employee.phone}</a></p>
                </div>
                <div class="col-md-6">
                    <h6><i class="fas fa-building me-2"></i>Work Information</h6>
                    <p><strong>Department:</strong> <span class="badge department-${employee.department.toLowerCase().replace(/\s+/g, '-')}">${employee.department}</span></p>
                    <p><strong>Employee ID:</strong> ID-${String(employee.id).padStart(3, '0')}</p>
                    <p><strong>Status:</strong> <span class="status-active">Active</span></p>
                    <p><strong>Hire Date:</strong> ${employee.hireDate || 'N/A'}</p>
                    <p><strong>Salary:</strong> $${employee.salary ? employee.salary.toLocaleString() : 'N/A'}</p>
                </div>
            </div>
        `;

        const modal = new bootstrap.Modal(document.getElementById('employeeModal'));
        modal.show();
    }

    editEmployee(id) {
        // Placeholder for edit functionality
        alert(`Edit functionality for employee ID ${id} would be implemented here.`);
    }

    downloadData() {
        let dataToDownload = this.currentDepartment === 'all' ? this.records : 
                           this.records.filter(record => record.department === this.currentDepartment);
        
        const filename = this.currentDepartment === 'all' ? 'all_employees.csv' : 
                        `${this.currentDepartment.replace(/\s+/g, '_').toLowerCase()}_employees.csv`;
        
        const csvContent = this.convertToCSV(dataToDownload);
        this.downloadCSV(csvContent, filename);
    }

    convertToCSV(data) {
        if (data.length === 0) return 'No data available';

        const headers = ['ID', 'First Name', 'Last Name', 'Age', 'Email', 'Department', 'Phone', 'Status', 'Hire Date', 'Salary'];
        let csvContent = headers.join(',') + '\n';
        
        data.forEach(record => {
            const row = [
                record.id,
                `"${record.firstName}"`,
                `"${record.lastName}"`,
                record.age,
                `"${record.email}"`,
                `"${record.department}"`,
                `"${record.phone}"`,
                `"${record.status || 'active'}"`,
                `"${record.hireDate || 'N/A'}"`,
                record.salary || 'N/A'
            ];
            csvContent += row.join(',') + '\n';
        });

        return csvContent;
    }

    downloadCSV(csvContent, filename) {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', filename);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
            window.open('data:text/csv;charset=utf-8,' + encodeURIComponent(csvContent));
        }
    }

    refreshData() {
        this.showLoadingSpinner();
        setTimeout(() => {
            this.filterRecords();
            this.hideLoadingSpinner();
        }, 500);
    }

    showLoadingSpinner() {
        document.getElementById('loadingSpinner').style.display = 'flex';
    }

    hideLoadingSpinner() {
        document.getElementById('loadingSpinner').style.display = 'none';
    }

    updateCurrentTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        document.getElementById('currentTime').textContent = timeString;
    }
}

// Initialize the application
let employeeManager;
document.addEventListener('DOMContentLoaded', function() {
    employeeManager = new EmployeeManager();
});