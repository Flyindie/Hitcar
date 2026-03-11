import { useEffect, useState, useContext } from 'react'
import "./MemberProfile.css"
import axios from 'axios';
import Loading from '../Loading';
import Swal from 'sweetalert2'
import { ProviderContext } from '../../main'

function MemberProfile() {
    const [profileData, setProfileData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalField, setModalField] = useState('');
    const [modalValue, setModalValue] = useState('');
    const [modalValue2, setModalValue2] = useState(''); // สำหรับชื่อ–นามสกุล
    const [modalLoading, setModalLoading] = useState(false);

    const { setProfileData: setProfileDataContext } = useContext(ProviderContext)

    useEffect(() => {
        const fetchProfileData = async () => {
            try {
                setIsLoading(true);
                const res = await axios.get("http://localhost:3000/auth/users", { withCredentials: true });
                setProfileData(res.data);
                if (setProfileDataContext) setProfileDataContext(res.data);
                setError(null);
            } catch (err) {
                console.error("Error fetching profile data:", err);
                setError("ไม่สามารถโหลดข้อมูลโปรไฟล์ได้");
            } finally {
                setIsLoading(false);
            }
        };
        fetchProfileData();
    }, [])

    const postImg = '/img/symbol/Post.svg'
    const telephoneImg = '/img/symbol/TelePhone.svg'
    const lockImg = '/img/symbol/Lock.svg'
    const painImg = '/img/profileImg/pain.svg'
    const earthImg = '/img/symbol/Earth.svg'
    const gayImg = '/img/symbol/Gay.svg'
    const displayImg = '/img/symbol/Display.svg'

    const fieldLabels = {
        email: 'Email',
        phone: 'Phone',
        password: 'Password',
        display_name: 'Display Name',
        gender: 'Gender',
        region: 'Country or region'
    };

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            Swal.fire({ title: 'ไฟล์ใหญ่เกินไป', text: 'ขนาดไฟล์ต้องไม่เกิน 5MB', icon: 'warning' });
            return;
        }
        if (!file.type.startsWith('image/')) {
            Swal.fire({ title: 'ประเภทไฟล์ไม่ถูกต้อง', text: 'กรุณาเลือกไฟล์รูปภาพเท่านั้น', icon: 'warning' });
            return;
        }

        setSelectedFile(file);
        await handleUpload(file);
    };

    const openModal = (field, currentValue = '') => {
        setModalField(field);

        if (field === 'name_surname') {
            setModalValue(profileData.name || '');
            setModalValue2(profileData.surname || '');
        } else {
            setModalValue(currentValue ?? '');
            setModalValue2('');
        }
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setModalField('');
        setModalValue('');
        setModalValue2('');
        setModalLoading(false);
    };

    const handleModalSubmit = async () => {
        // กรณีอัปเดตชื่อ–นามสกุล
        if (modalField === 'name_surname') {
            if (!modalValue.trim() || !modalValue2.trim()) {
                Swal.fire({ title: 'กรุณากรอกข้อมูล', text: 'กรุณากรอกชื่อและนามสกุลให้ครบ', icon: 'warning' });
                return;
            }

            try {
                setModalLoading(true);
                const payload = { name: modalValue.trim(), surname: modalValue2.trim() };
                const res = await axios.put('http://localhost:3000/auth/users/edit', payload, { withCredentials: true });

                if (res.status === 200 || res.status === 201) {
                    const profileRes = await axios.get('http://localhost:3000/auth/users', { withCredentials: true });
                    setProfileData(profileRes.data);
                    if (setProfileDataContext) setProfileDataContext(profileRes.data);
                    Swal.fire({ title: 'บันทึกเรียบร้อย', text: 'ชื่อและนามสกุลอัพเดทแล้ว', icon: 'success' });
                    closeModal();
                } else {
                    Swal.fire({ title: 'ไม่สำเร็จ', text: 'ไม่สามารถบันทึกข้อมูลได้ กรุณาลองใหม่', icon: 'error' });
                }
            } catch (err) {
                console.error('Error updating name/surname:', err);
                Swal.fire({ title: 'เกิดข้อผิดพลาด', text: 'ไม่สามารถบันทึกข้อมูลได้ กรุณาลองใหม่', icon: 'error' });
            } finally {
                setModalLoading(false);
            }
            return;
        }

        // ฟิลด์อื่น ๆ
        if (!modalValue || modalValue.toString().trim() === '') {
            Swal.fire({ title: 'กรุณากรอกข้อมูล', text: 'กรุณากรอกข้อมูลก่อนบันทึก', icon: 'warning' });
            return;
        }

        if (modalField === 'password' && modalValue.length < 8) {
            Swal.fire({ title: 'รหัสผ่านไม่ถูกต้อง', text: 'รหัสผ่านต้องมีความยาวอย่างน้อย 8 ตัวอักษร', icon: 'warning' });
            return;
        }

        try {
            setModalLoading(true);
            const payload = { [modalField]: modalValue };
            const res = await axios.put('http://localhost:3000/auth/users/edit', payload, { withCredentials: true });

            if (res.status === 200 || res.status === 201) {
                const profileRes = await axios.get('http://localhost:3000/auth/users', { withCredentials: true });
                setProfileData(profileRes.data);
                if (setProfileDataContext) setProfileDataContext(profileRes.data);
                Swal.fire({ title: 'บันทึกเรียบร้อย', text: 'ข้อมูลของคุณอัพเดทแล้ว', icon: 'success' });
                closeModal();
            } else {
                Swal.fire({ title: 'ไม่สำเร็จ', text: 'ไม่สามารถบันทึกข้อมูลได้ กรุณาลองใหม่', icon: 'error' });
            }
        } catch (err) {
            console.error('Error updating profile field:', err);
            Swal.fire({ title: 'เกิดข้อผิดพลาด', text: 'ไม่สามารถบันทึกข้อมูลได้ กรุณาลองใหม่', icon: 'error' });
        } finally {
            setModalLoading(false);
        }
    };

    const handleUpload = async (file) => {
        try {
            setUploading(true);
            const formData = new FormData();
            formData.append('file', file);

            const response = await axios.post(
                'http://localhost:3000/auth/users/upload',
                formData,
                {
                    withCredentials: true,
                    headers: { 'Content-Type': 'multipart/form-data' },
                }
            );

            if (response.status === 200 || response.status === 201) {
                const res = await axios.get("http://localhost:3000/auth/users", { withCredentials: true });
                setProfileData(res.data);
                if (setProfileDataContext) setProfileDataContext(res.data);
                Swal.fire({ title: 'อัพโหลดสำเร็จ', text: 'รูปภาพอัพโหลดเรียบร้อย', icon: 'success' });
            }
        } catch (error) {
            console.error('Error uploading file:', error);
            Swal.fire({ title: 'เกิดข้อผิดพลาด', text: 'ไม่สามารถอัพโหลดรูปภาพได้ กรุณาลองใหม่อีกครั้ง', icon: 'error' });
        } finally {
            setUploading(false);
        }
    };

    if (isLoading) return <Loading />;
    if (error) return <div>{error}</div>;
    if (!profileData) return <div>ไม่พบข้อมูลผู้ใช้ กรุณาเข้าสู่ระบบใหม่อีกครั้ง</div>;

    return (
        <div>
            {/*----------------------------------------Account Security-----------------------------------------------*/}
            <div className='member-infoBox-background'>
                <div className='member-infoBox-container'>
                    <h2 className='member-infoBox-header'>Account Security</h2>
                    <div className='member-infoBox-grid'>
                        <div className='member-infoBox-cell'>
                            <div className='mb-cell-container'>
                                <div className='mc-cell-header-block'>
                                    <img src={postImg} />
                                    <span className='mb-cell-header'>Linked Email</span>
                                </div>
                                <span className='mb-cell-info'>{profileData.email}</span>
                            </div>
                            <a className='mb-cell-link' href='#' onClick={(e) => { e.preventDefault(); openModal('email', profileData.email); }}>Update</a>
                        </div>
                        <div className='member-infoBox-cell'>
                            <div className='mb-cell-container'>
                                <div className='mb-cell-header-block'>
                                    <img src={telephoneImg} />
                                    <span className='mb-cell-header'>Linked Phone Number</span>
                                </div>
                                <span className='mb-cell-info'>{profileData.phone || "please update phone number"}</span>
                            </div>
                            <a className='mb-cell-link' href='#' onClick={(e) => { e.preventDefault(); openModal('phone', profileData.phone); }}>Update</a>
                        </div>
                        <div className='member-infoBox-cell'>
                            <div className='mb-cell-container'>
                                <div className='mb-cell-header-block'>
                                    <img src={lockImg} />
                                    <span className='mb-cell-header'>Password</span>
                                </div>
                                <span className='mb-cell-info'>Set a password to protect your account</span>
                            </div>
                            <button className='mb-cell-btn' onClick={() => openModal('password')}>Set</button>
                        </div>
                    </div>
                </div>
            </div>

            {/*----------------------------------------Member Profile-----------------------------------------------*/}
            <div className='memberProfile-background'>
                <h2 className='memberProfile-header'>Member Profile</h2>
                <div className='memberProfile-container'>
                    <img className='img-ac' src={profileData.img_path ? `http://localhost:3000/${profileData.img_path}` : painImg} alt="Profile" />
                    <div className='memberProfile-info'>
                        <div className='memberProfile-text'>
                            <p className='memberProfile-name'>{profileData.name || "Firstname"} {profileData.surname || "Lastname"}</p>
                        </div>
                        <a className='mb-cell-link' href='#' onClick={(e) => { e.preventDefault(); openModal('name_surname'); }}>Update</a>
                    </div>
                </div>
                <input
                    type="file"
                    id="profile-photo"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                />
                <button
                    className='memberProfile-btn'
                    onClick={() => document.getElementById('profile-photo').click()}
                    disabled={uploading}
                >
                    {uploading ? 'Uploading...' : 'Change Profile Pic'}
                </button>

                {/* Modal */}
                {modalOpen && (
                    <div className="mp-modal-overlay">
                        <div className="mp-modal">
                            <h3 className='mp-modal-header'>
                                {modalField === 'password' ? 'Change password' :
                                    modalField === 'name_surname' ? 'Edit Name and Surname' :
                                    `Edit ${fieldLabels[modalField] || modalField}`}
                            </h3>

                            {modalField === 'name_surname' ? (
                                <>
                                    <div style={{ marginBottom: 12 }}>
                                        <input
                                            type="text"
                                            className="mp-modal-inputbox buttom-margin"
                                            placeholder="Name"
                                            value={modalValue}
                                            onChange={(e) => setModalValue(e.target.value)}                        
                                        />
                                        <input
                                            type="text"
                                            placeholder="Surname"
                                            value={modalValue2}
                                            onChange={(e) => setModalValue2(e.target.value)}
                                            className="mp-modal-inputbox"
                                        />
                                    </div>
                                </>
                            ) : (
                                <div style={{ marginBottom: 12 }}>
                                    <input
                                        type={modalField === 'password' ? 'password' : 'text'}
                                        value={modalValue}
                                        onChange={(e) => setModalValue(e.target.value)}
                                        className="mp-modal-inputbox"
                                    />
                                </div>
                            )}

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                                <button onClick={closeModal} disabled={modalLoading} className='mp-modal-btn'>cancel</button>
                                <button onClick={handleModalSubmit} disabled={modalLoading} className='mp-modal-btn save-btn'>
                                    {modalLoading ? 'Saving data...' : 'save'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/*----------------------------------------Personal Info-----------------------------------------------*/}
            <div className='member-infoBox-background'>
                <div className='member-infoBox-container'>
                    <h2 className='member-infoBox-header'>Personal Info</h2>
                    <div className='member-infoBox-grid'>
                        <div className='member-infoBox-cell'>
                            <div className='mb-cell-container'>
                                <div className='mc-cell-header-block'>
                                    <img src={gayImg} />
                                    <span className='mb-cell-header'>Gender</span>
                                </div>
                                <span className='mb-cell-info'>{profileData.gender || 'Not specified'}</span>
                            </div>
                            <a className='mb-cell-link' href='#' onClick={(e) => { e.preventDefault(); openModal('gender', profileData.gender); }}>Update</a>
                        </div>
                        <div className='member-infoBox-cell'>
                            <div className='mb-cell-container'>
                                <div className='mb-cell-header-block'>
                                    <img src={displayImg} />
                                    <span className='mb-cell-header'>Display Name</span>
                                </div>
                                <span className='mb-cell-info'>{profileData.display_name || profileData.name || 'Not specified'}</span>
                            </div>
                            <a className='mb-cell-link' href='#' onClick={(e) => { e.preventDefault(); openModal('display_name', profileData.display_name || profileData.name); }}>Update</a>
                        </div>
                        <div className='member-infoBox-cell'>
                            <div className='mb-cell-container'>
                                <div className='mb-cell-header-block'>
                                    <img src={earthImg} />
                                    <span className='mb-cell-header'>Country or region</span>
                                </div>
                                <span className='mb-cell-info'>{profileData.region || 'Not specified'}</span>
                            </div>
                            <a className='mb-cell-link' href='#' onClick={(e) => { e.preventDefault(); openModal('region', profileData.region); }}>Update</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MemberProfile
