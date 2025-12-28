//  Mock data service for demo purposes
export interface MockComplaint {
  id: string;
  ticketId: string;
  category: string;
  description: string;
  status: string;
  userId?: string;
  userEmail?: string;
  createdAt: Date;
  isAnonymous: boolean;
}

const mockComplaints: MockComplaint[] = [
  {
    id: '1',
    ticketId: 'CB12345678',
    category: 'Lab',
    description: 'Computer not working in Lab 2',
    status: 'In Progress',
    userId: 'user1',
    userEmail: 'student@campus.edu',
    createdAt: new Date('2025-01-15'),
    isAnonymous: false
  },
  {
    id: '2', 
    ticketId: 'CB87654321',
    category: 'Hostel',
    description: 'WiFi connection issues in hostel room',
    status: 'Pending',
    userId: 'user2',
    userEmail: 'student2@campus.edu',
    createdAt: new Date('2025-01-14'),
    isAnonymous: false
  },
  {
    id: '3',
    ticketId: 'CB11223344',
    category: 'Library',
    description: 'Book return system not working',
    status: 'Resolved',
    userId: null,
    userEmail: null,
    createdAt: new Date('2025-01-13'),
    isAnonymous: true
  }
];

export class MockFirebaseService {
  private complaints: MockComplaint[] = [...mockComplaints];

  async getComplaints(): Promise<MockComplaint[]> {
    return new Promise(resolve => {
      setTimeout(() => resolve([...this.complaints]), 500);
    });
  }

  async getComplaintsByUser(userId: string): Promise<MockComplaint[]> {
    return new Promise(resolve => {
      setTimeout(() => {
        const userComplaints = this.complaints.filter(c => c.userId === userId);
        resolve(userComplaints);
      }, 500);
    });
  }

  async getComplaintByTicketId(ticketId: string): Promise<MockComplaint | null> {
    return new Promise(resolve => {
      setTimeout(() => {
        const complaint = this.complaints.find(c => c.ticketId === ticketId);
        resolve(complaint || null);
      }, 500);
    });
  }

  async addComplaint(complaint: Omit<MockComplaint, 'id' | 'createdAt'>): Promise<string> {
    return new Promise(resolve => {
      setTimeout(() => {
        const newComplaint: MockComplaint = {
          ...complaint,
          id: Date.now().toString(),
          createdAt: new Date()
        };
        this.complaints.push(newComplaint);
        resolve(newComplaint.id);
      }, 500);
    });
  }

  async updateComplaintStatus(id: string, status: string): Promise<void> {
    return new Promise(resolve => {
      setTimeout(() => {
        const complaint = this.complaints.find(c => c.id === id);
        if (complaint) {
          complaint.status = status;
        }
        resolve();
      }, 500);
    });
  }

  generateTicketId(): string {
    return 'CB' + Math.random().toString(36).substr(2, 8).toUpperCase();
  }
}

export const mockFirebaseService = new MockFirebaseService();
 