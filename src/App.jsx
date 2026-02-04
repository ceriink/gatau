import './App.css';
import { useState } from 'react';

function Header() {
	return (
		<div className='header-container'>
			<h1>Data Buku</h1>
			<p>Koleksi Buku Literasi Digital</p>
		</div>
	);
}

function Databuku(props) {
	return (
		<div className='book-card'>
			<h2>{props.judul}</h2>
			<div className='book-info'>
				<p>
					<strong>Penerbit</strong>
					<span>{props.penerbit}</span>
				</p>
				<p>
					<strong>Tahun</strong>
					<span>{props.tahun}</span>
				</p>
			</div>
		</div>
	);
}

function App() {
	const [showModal, setShowModal] = useState(false);
	const [buku, setBuku] = useState([
		{ judul: 'Three Days of Happiness', penerbit: 'Gramedia', tahun: '2020' },
		{ judul: 'Hujan', penerbit: 'Gramedia', tahun: '2016' },
		{ judul: 'Janji', penerbit: 'Sabak Grip Nusantara', tahun: '2021' }
	]);

	const [form, setForm] = useState({
		judul: '',
		penerbit: '',
		tahun: ''
	});

	console.log(form);

	return (
		<>
			<Header />
			<button onClick={() => setShowModal(true)} className="btn-tambah">+ Tambah</button>
			<div className='books-grid'>
				{buku.map((buku, index) => (
					<Databuku
						key={index}
						judul={buku.judul}
						penerbit={buku.penerbit}
						tahun={buku.tahun}
					/>
				))}
			</div>
			{showModal && (
				<div className='modal-overlay'>
					<div className='modal-content'>
						<h2>Tambah Buku</h2>
						<form>
							<div className="form-group">
								<label>Judul</label>
								<input type="text" name='judul' placeholder="Masukkan judul buku"
								onChange={(x) => setForm({ ...form, judul: x.target.value })} />
							</div>
							<div className="form-group">
								<label>Penerbit</label>
								<input type="text" name='penerbit' placeholder="Masukkan nama penerbit"
								onChange={(x) => setForm({ ...form, penerbit: x.target.value })} />
							</div>
							<div className="form-group">
								<label>Tahun</label>
								<input type="number" name='tahun' placeholder="Masukkan tahun terbit"
								onChange={(x) => setForm({ ...form, tahun: x.target.value })} />
							</div>
							<button
								type="button"
								className='btn-hapus'
								onClick={() => setShowModal(false)}
							>
								Batal
							</button>
							<button type="submit" className="btn-save">Simpan</button>
						</form>
					</div>
				</div>
			)}
		</>
	);
}

export default App;