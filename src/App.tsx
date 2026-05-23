import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Trophy,
  FileText,
  BarChart3,
  Users,
  Bell,
  Search,
  PlayCircle,
} from 'lucide-react';

type User = {
  email: string;
  password: string;
  role: 'student' | 'admin';
};

type SyllabusItem = {
  name: string;
  progress: number;
};

type TestItem = {
  title: string;
  students: number;
  duration: string;
};

type MaterialItem = {
  title: string;
  type: string;
  content: string;
};

/*
========================================
FASTAPI + POSTGRESQL BACKEND UPGRADE
========================================

BACKEND STACK
-------------
- FastAPI
- PostgreSQL
- SQLAlchemy
- JWT Authentication
- Passlib Password Hashing
- Role-Based Authentication
- Real User Database

INSTALLATION
------------

pip install fastapi uvicorn sqlalchemy psycopg2-binary python-jose passlib python-multipart bcrypt

DATABASE TABLES
---------------

Users
- id
- email
- hashed_password
- role

Tests
- id
- title
- duration
- created_by

Materials
- id
- title
- type
- content

FASTAPI BACKEND EXAMPLE
-----------------------

from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.orm import declarative_base, sessionmaker
from jose import jwt
from passlib.context import CryptContext

DATABASE_URL = 'postgresql://postgres:password@localhost/quantumprep'

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

SECRET_KEY = 'SUPER_SECRET_KEY'
ALGORITHM = 'HS256'

pwd_context = CryptContext(schemes=['bcrypt'])

class User(Base):
    __tablename__ = 'users'

    id = Column(Integer, primary_key=True)
    email = Column(String, unique=True)
    hashed_password = Column(String)
    role = Column(String)

Base.metadata.create_all(bind=engine)

app = FastAPI()

@app.post('/register')
def register(email: str, password: str, role: str = 'student'):
    db = SessionLocal()

    hashed = pwd_context.hash(password)

    user = User(
        email=email,
        hashed_password=hashed,
        role=role
    )

    db.add(user)
    db.commit()

    return {'message': 'User created'}

@app.post('/login')
def login(email: str, password: str):
    db = SessionLocal()

    user = db.query(User).filter(User.email == email).first()

    if not user:
        raise HTTPException(status_code=401)

    if not pwd_context.verify(password, user.hashed_password):
        raise HTTPException(status_code=401)

    token = jwt.encode(
        {'email': user.email, 'role': user.role},
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return {'access_token': token}

RUN BACKEND
-----------
uvicorn main:app --reload

========================================
FRONTEND SHOULD CONNECT USING
========================================

fetch('http://localhost:8000/login')

========================================
PRODUCTION DEPLOYMENT
========================================

Frontend:
- Vercel

Backend:
- Render / Railway / EC2

Database:
- Neon PostgreSQL / Supabase PostgreSQL

========================================
*/

export default function QuantumPrepPlatform() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedTest, setSelectedTest] = useState<string | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialItem | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [newTestTitle, setNewTestTitle] = useState('');
  const [newMaterialTitle, setNewMaterialTitle] = useState('');

  const users: User[] = [
    {
      email: 'student@gateprep.com',
      password: 'gate123',
      role: 'student',
    },
    {
      email: 'admin@quantumprep.com',
      password: 'admin123',
      role: 'admin',
    },
  ];

  const [syllabus, setSyllabus] = useState<SyllabusItem[]>([
    { name: 'Quantum Mechanics', progress: 82 },
    { name: 'Spectroscopy', progress: 67 },
    { name: 'Organic Chemistry', progress: 54 },
  ]);

  const [tests, setTests] = useState<TestItem[]>([
    {
      title: 'GATE Full Length Test',
      students: 1200,
      duration: '3 Hours',
    },
    {
      title: 'CSIR-NET PYQ Challenge',
      students: 840,
      duration: '90 Minutes',
    },
  ]);

  const [materials, setMaterials] = useState<MaterialItem[]>([
    {
      title: 'Coordination Chemistry Notes',
      type: 'PDF Notes',
      content:
        'Complete notes covering bonding, crystal field theory and organometallic chemistry.',
    },
    {
      title: 'NMR Spectroscopy Lecture',
      type: 'Video Lecture',
      content: 'Recorded lecture on proton and carbon NMR spectroscopy.',
    },
    {
      title: 'Reaction Mechanism Flashcards',
      type: 'Flashcards',
      content: 'Quick revision flashcards for named reactions and mechanisms.',
    },
  ]);

  useEffect(() => {
    const savedTests = localStorage.getItem('tests');
    const savedMaterials = localStorage.getItem('materials');

    if (savedTests) {
      setTests(JSON.parse(savedTests));
    }

    if (savedMaterials) {
      setMaterials(JSON.parse(savedMaterials));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tests', JSON.stringify(tests));
  }, [tests]);

  useEffect(() => {
    localStorage.setItem('materials', JSON.stringify(materials));
  }, [materials]);

  const sidebarItems = [
    {
      key: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard size={18} />,
    },
    {
      key: 'syllabus',
      label: 'Syllabus',
      icon: <BookOpen size={18} />,
    },
    {
      key: 'tests',
      label: 'Tests',
      icon: <Trophy size={18} />,
    },
    {
      key: 'materials',
      label: 'Materials',
      icon: <FileText size={18} />,
    },
    {
      key: 'analytics',
      label: 'Analytics',
      icon: <BarChart3 size={18} />,
    },
    {
      key: 'community',
      label: 'Community',
      icon: <Users size={18} />,
    },
  ];

  const handleLogin = () => {
    console.log('Login attempt:', email, password);
    if (!email.trim() || !password.trim()) {
      alert('Please enter email and password');
      return;
    }

    const validUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (validUser) {
      setCurrentUser(validUser);
      setIsAuthenticated(true);
    } else {
      alert('Invalid credentials');
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    setEmail('');
    setPassword('');
  };

  const updateProgress = (index: number, value: number) => {
    const updated = [...syllabus];
    updated[index].progress = value;
    setSyllabus(updated);
  };

  const addTestSeries = () => {
    if (!newTestTitle.trim()) return;

    setTests([
      ...tests,
      {
        title: newTestTitle,
        students: 0,
        duration: '3 Hours',
      },
    ]);

    setNewTestTitle('');
  };

  const addStudyMaterial = () => {
    if (!newMaterialTitle.trim()) return;

    setMaterials([
      ...materials,
      {
        title: newMaterialTitle,
        type: 'PDF Notes',
        content: 'New admin uploaded study material.',
      },
    ]);

    setNewMaterialTitle('');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#050816] flex items-center justify-center px-6 text-white">
        <div className="w-full max-w-md bg-[#0d1328] border border-white/10 rounded-3xl p-10 shadow-2xl">
          <h1 className="text-5xl font-black mb-3 bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent text-center">
            QuantumPrep
          </h1>

          <p className="text-center text-gray-400 mb-10">
            GATE & CSIR-NET Learning Platform
          </p>

          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin();
            }}
          >
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#10172d] border border-white/10 rounded-2xl px-5 py-4 outline-none"
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#10172d] border border-white/10 rounded-2xl px-5 py-4 outline-none"
            />

            <button
              type="submit"
              onClick={handleLogin}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 font-semibold"
            >
              Login
            </button>

            <div className="bg-[#10172d] rounded-2xl p-4 text-sm text-gray-400 border border-white/10">
              <p>Student: student@gateprep.com / gate123</p>
              <p>Admin: admin@quantumprep.com / admin123</p>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050816] text-white flex">
      <aside className="w-72 bg-[#0b1020] border-r border-white/10 p-6 fixed h-screen overflow-y-auto">
        <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
          QuantumPrep
        </h1>

        <p className="text-gray-400 mb-10 text-sm">
          Elite Coaching Platform
        </p>

        <div className="space-y-3">
          {sidebarItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl transition-all ${
                activeTab === item.key
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600'
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      </aside>

      <main className="ml-72 flex-1 p-8">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-4xl font-bold">Welcome Back</h2>
            <p className="text-gray-400 mt-2">
              Continue your preparation journey.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="bg-white/5 border border-white/10 p-4 rounded-2xl">
              <Bell size={18} />
            </button>

            <button
              onClick={logout}
              className="px-5 py-3 rounded-2xl bg-red-500/20 border border-red-500/30 text-red-300"
            >
              Logout
            </button>
          </div>
        </div>

        {activeTab === 'dashboard' && (
          <div className="bg-white/5 border border-white/10 rounded-3xl p-10">
            <h1 className="text-5xl font-black mb-5">
              Crack GATE & CSIR-NET
            </h1>

            <p className="text-gray-300 text-lg max-w-2xl">
              Full coaching ecosystem with PYQs, live tests, rankings,
              analytics, videos, notes and flashcards.
            </p>
          </div>
        )}

        {activeTab === 'syllabus' && (
          <div className="space-y-8">
            {syllabus.map((item, index) => (
              <div
                key={index}
                className="bg-[#10172d] rounded-3xl p-6 border border-white/10"
              >
                <div className="flex justify-between mb-4">
                  <span className="text-xl font-semibold">{item.name}</span>
                  <span>{item.progress}%</span>
                </div>

                <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden mb-5">
                  <div
                    className="h-4 bg-gradient-to-r from-cyan-400 to-indigo-500"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>

                <input
                  type="range"
                  min="0"
                  max="100"
                  value={item.progress}
                  onChange={(e) =>
                    updateProgress(index, Number(e.target.value))
                  }
                  className="w-full"
                />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'tests' && (
          <div>
            <div className="grid grid-cols-2 gap-6 mb-8">
              {tests.map((test, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-3xl p-8"
                >
                  <h3 className="text-3xl font-bold mb-4">{test.title}</h3>

                  <div className="space-y-2 text-gray-400 mb-8">
                    <p>{test.students} Students</p>
                    <p>{test.duration}</p>
                  </div>

                  <button
                    onClick={() => setSelectedTest(test.title)}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 flex items-center justify-center gap-2 font-semibold"
                  >
                    <PlayCircle size={18} />
                    Start Test
                  </button>
                </div>
              ))}
            </div>

            {selectedTest && (
              <div className="bg-[#10172d] border border-cyan-400/30 rounded-3xl p-8">
                <h2 className="text-4xl font-bold mb-4">{selectedTest}</h2>

                <p className="text-gray-400">
                  Test engine started successfully.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'materials' && (
          <div>
            <div className="grid grid-cols-3 gap-6 mb-8">
              {materials.map((material, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-3xl p-8"
                >
                  <h3 className="text-2xl font-bold mb-4">
                    {material.title}
                  </h3>

                  <p className="text-gray-400 mb-8">{material.type}</p>

                  <button
                    onClick={() => setSelectedMaterial(material)}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 font-semibold"
                  >
                    Open Resource
                  </button>
                </div>
              ))}
            </div>

            {selectedMaterial && (
              <div className="bg-[#10172d] border border-cyan-400/30 rounded-3xl p-8">
                <h2 className="text-4xl font-bold mb-4">
                  {selectedMaterial.title}
                </h2>

                <p className="text-cyan-300 mb-4">
                  {selectedMaterial.type}
                </p>

                <p className="text-gray-300 text-lg leading-relaxed">
                  {selectedMaterial.content}
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <h3 className="text-gray-400 mb-3">Accuracy</h3>
              <p className="text-5xl font-bold text-cyan-300">87%</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <h3 className="text-gray-400 mb-3">National Rank</h3>
              <p className="text-5xl font-bold text-indigo-300">142</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <h3 className="text-gray-400 mb-3">Questions Solved</h3>
              <p className="text-5xl font-bold text-cyan-300">12450</p>
            </div>
          </div>
        )}

        {activeTab === 'community' && (
          <div className="bg-white/5 border border-white/10 rounded-3xl p-10 text-center">
            <h2 className="text-5xl font-bold mb-5">Community Hub</h2>

            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Discuss doubts, compete in rankings and connect with aspirants.
            </p>
          </div>
        )}

        {currentUser?.role === 'admin' && (
          <div className="mt-10 bg-[#10172d] border border-cyan-400/20 rounded-3xl p-10">
            <h2 className="text-4xl font-bold mb-8 text-cyan-300">
              Admin Control Panel
            </h2>

            <div className="grid grid-cols-2 gap-8">
              <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
                <h3 className="text-2xl font-bold mb-5">
                  Add Test Series
                </h3>

                <input
                  value={newTestTitle}
                  onChange={(e) => setNewTestTitle(e.target.value)}
                  placeholder="Enter Test Title"
                  className="w-full bg-[#0b1020] border border-white/10 rounded-2xl px-5 py-4 outline-none mb-5"
                />

                <button
                  onClick={addTestSeries}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 font-semibold"
                >
                  Add Test Series
                </button>
              </div>

              <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
                <h3 className="text-2xl font-bold mb-5">
                  Add Study Material
                </h3>

                <input
                  value={newMaterialTitle}
                  onChange={(e) => setNewMaterialTitle(e.target.value)}
                  placeholder="Enter Material Title"
                  className="w-full bg-[#0b1020] border border-white/10 rounded-2xl px-5 py-4 outline-none mb-5"
                />

                <button
                  onClick={addStudyMaterial}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 font-semibold"
                >
                  Upload Material
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
