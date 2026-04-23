import { useEffect, useState } from 'react';
import { Card } from '../components/Card';
import { api, setToken } from '../services/api';

interface Summary {
  totalEquipments: number;
  totalUsers: number;
  totalEventsToday: number;
  productiveEvents: number;
  stopEvents: number;
}

interface Equipment {
  id: number;
  tag: string;
  name: string;
  type: { name: string };
}

export function App() {
  const [token, setLocalToken] = useState('');
  const [login, setLogin] = useState('admin');
  const [password, setPassword] = useState('123456');
  const [summary, setSummary] = useState<Summary | null>(null);
  const [equipments, setEquipments] = useState<Equipment[]>([]);
  const [error, setError] = useState('');

  async function handleLogin() {
    try {
      setError('');
      const response = await api.post('/auth/login', { login, password });
      setLocalToken(response.data.token);
      setToken(response.data.token);
    } catch {
      setError('Falha no login.');
    }
  }

  useEffect(() => {
    if (!token) return;

    Promise.all([api.get('/kpis/summary'), api.get('/equipments')])
      .then(([summaryResponse, equipmentResponse]) => {
        setSummary(summaryResponse.data);
        setEquipments(equipmentResponse.data);
      })
      .catch(() => setError('Nao foi possivel carregar os dados do painel.'));
  }, [token]);

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Sistema de Mineracao</h1>
          <p>Painel inicial de operacao e gestao</p>
        </div>
      </header>

      {!token ? (
        <section className="login-box">
          <h2>Acesso</h2>
          <input value={login} onChange={(e) => setLogin(e.target.value)} placeholder="Login" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Senha" type="password" />
          <button onClick={handleLogin}>Entrar</button>
          {error && <p className="error">{error}</p>}
        </section>
      ) : (
        <>
          <section className="grid">
            <Card title="Equipamentos ativos">
              <strong>{summary?.totalEquipments ?? 0}</strong>
            </Card>
            <Card title="Usuarios ativos">
              <strong>{summary?.totalUsers ?? 0}</strong>
            </Card>
            <Card title="Eventos hoje">
              <strong>{summary?.totalEventsToday ?? 0}</strong>
            </Card>
            <Card title="Eventos produtivos">
              <strong>{summary?.productiveEvents ?? 0}</strong>
            </Card>
          </section>

          <section className="card">
            <h3>Frota cadastrada</h3>
            <table>
              <thead>
                <tr>
                  <th>Tag</th>
                  <th>Nome</th>
                  <th>Tipo</th>
                </tr>
              </thead>
              <tbody>
                {equipments.map((equipment) => (
                  <tr key={equipment.id}>
                    <td>{equipment.tag}</td>
                    <td>{equipment.name}</td>
                    <td>{equipment.type.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </div>
  );
}
