import { useState, useEffect, useRef } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const AdminSliders = () => {
    const [sliders, setSliders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);
    const fileInputRef = useRef(null);

    const [currentSlider, setCurrentSlider] = useState({
        id: null,
        title: '',
        subtitle: '',
        button_text: '',
        button_link: '',
        order: 0,
        status: true,
        image: null,
    });

    const fetchSliders = async () => {
        setLoading(true);
        try {
            const response = await api.get('/api/v1/admin/sliders');
            setSliders(response.data.data);
        } catch (error) {
            toast.error("Failed to load sliders");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSliders();
    }, []);

    const handleOpenModal = (slider = null) => {
        if (slider) {
            setIsEditing(true);
            setCurrentSlider({ ...slider, image: null });
            setImagePreview(slider.image);
        } else {
            setIsEditing(false);
            setCurrentSlider({
                id: null,
                title: '',
                subtitle: '',
                button_text: '',
                button_link: '',
                order: sliders.length,
                status: true,
                image: null,
            });
            setImagePreview(null);
        }
        setShowModal(true);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setCurrentSlider({ ...currentSlider, image: file });
            const reader = new FileReader();
            reader.onloadend = () => setImagePreview(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);

        try {
            const formData = new FormData();
            formData.append('title', currentSlider.title);
            formData.append('subtitle', currentSlider.subtitle);
            if (currentSlider.button_text) formData.append('button_text', currentSlider.button_text);
            if (currentSlider.button_link) formData.append('button_link', currentSlider.button_link);
            formData.append('order', currentSlider.order);
            formData.append('status', currentSlider.status ? '1' : '0');
            if (currentSlider.image instanceof File) {
                formData.append('image', currentSlider.image);
            }

            if (isEditing) {
                formData.append('_method', 'PUT');
                await api.post(`/api/v1/admin/sliders/${currentSlider.id}`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                toast.success("Slider synchronized successfully");
            } else {
                await api.post('/api/v1/admin/sliders', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                toast.success("New slider deployed successfully");
            }
            setShowModal(false);
            fetchSliders();
        } catch (error) {
            toast.error(error.response?.data?.message || "Operation failed");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this slider? This action cannot be undone.")) return;
        try {
            await api.delete(`/api/v1/admin/sliders/${id}`);
            toast.success("Slider removed successfully");
            fetchSliders();
        } catch (error) {
            toast.error("Failed to delete slider");
        }
    };

    const toggleStatus = async (id, currentStatus) => {
        try {
            const slider = sliders.find(s => s.id === id);
            const formData = new FormData();
            formData.append('_method', 'PUT');
            formData.append('status', currentStatus ? '0' : '1');
            formData.append('title', slider.title);
            formData.append('subtitle', slider.subtitle);
            await api.post(`/api/v1/admin/sliders/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.success("Slider status updated");
            fetchSliders();
        } catch (error) {
            toast.error("Status toggle failed");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <Icon icon="solar:slider-horizontal-bold-duotone" className="w-16 h-16 text-sky-500/20 animate-pulse mb-6" />
                <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-sky-500 w-1/3 rounded-full animate-marquee"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-sky-500/40 mt-6 italic">Loading Visual Assets</p>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-32">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-500 shadow-2xl shadow-sky-500/5">
                            <Icon icon="solar:slider-horizontal-bold-duotone" className="w-7 h-7" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase">Hero <span className="text-sky-500">Slides</span></h1>
                            <p className="text-[10px] text-white/40 uppercase font-black tracking-[0.3em] mt-1 italic">Storefront visual banner management and sequencing.</p>
                        </div>
                    </div>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="h-14 px-8 rounded-2xl bg-white text-black font-black text-[11px] uppercase tracking-[0.2em] hover:bg-sky-500 hover:text-white transition-all flex items-center gap-3 shadow-2xl shadow-white/5 active:scale-95 group"
                >
                    <Icon icon="solar:add-circle-bold" className="w-5 h-5 group-hover:scale-125 transition-transform text-sky-500 group-hover:text-white" />
                    Deploy Slide
                </button>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-3 gap-6">
                <div className="bg-[#0D0D0D] border border-white/5 rounded-3xl p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-500">
                        <Icon icon="solar:gallery-bold-duotone" className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-3xl font-black text-white italic tracking-tighter">{sliders.length}</p>
                        <p className="text-[9px] font-black uppercase tracking-widest text-white/20 italic">Total Slides</p>
                    </div>
                </div>
                <div className="bg-[#0D0D0D] border border-white/5 rounded-3xl p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                        <Icon icon="solar:check-circle-bold-duotone" className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-3xl font-black text-white italic tracking-tighter">{sliders.filter(s => s.status).length}</p>
                        <p className="text-[9px] font-black uppercase tracking-widest text-white/20 italic">Active</p>
                    </div>
                </div>
                <div className="bg-[#0D0D0D] border border-white/5 rounded-3xl p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                        <Icon icon="solar:close-circle-bold-duotone" className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-3xl font-black text-white italic tracking-tighter">{sliders.filter(s => !s.status).length}</p>
                        <p className="text-[9px] font-black uppercase tracking-widest text-white/20 italic">Inactive</p>
                    </div>
                </div>
            </div>

            {/* Slider List */}
            <div className="space-y-6">
                {sliders.length === 0 ? (
                    <div className="py-32 bg-white/5 border border-white/10 rounded-[3rem] flex flex-col items-center gap-6 opacity-20 border-dashed">
                        <Icon icon="solar:gallery-bold-duotone" className="w-20 h-20" />
                        <p className="text-sm font-black uppercase tracking-widest italic">No visual slides configured. Deploy your first banner above.</p>
                    </div>
                ) : (
                    sliders.map((slider, index) => (
                        <div key={slider.id} className="group relative">
                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-sky-500/10 blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none rounded-full" />

                            <div className="relative bg-[#0D0D0D] border border-white/5 rounded-[2rem] overflow-hidden shadow-2xl transition-all group-hover:border-white/10 flex">
                                {/* Image Preview */}
                                <div className="relative w-80 h-56 flex-shrink-0 overflow-hidden bg-white/5">
                                    {slider.image ? (
                                        <img
                                            src={slider.image}
                                            alt={slider.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-white/10">
                                            <Icon icon="solar:gallery-bold-duotone" className="w-16 h-16" />
                                        </div>
                                    )}
                                    {/* Order Badge */}
                                    <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-black/80 backdrop-blur-xl border border-white/10 flex items-center justify-center">
                                        <span className="text-sm font-black text-white italic">#{index + 1}</span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex-1 p-8 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-start justify-between mb-4">
                                            <div>
                                                <h3 className="text-xl font-black text-white italic tracking-tighter uppercase group-hover:text-sky-500 transition-colors">{slider.title}</h3>
                                                <p className="text-xs text-white/30 font-bold mt-1 line-clamp-2">{slider.subtitle}</p>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border transition-all ${slider.status
                                                    ? 'border-emerald-500/30 text-emerald-400 bg-emerald-400/5 shadow-lg shadow-emerald-500/10'
                                                    : 'border-white/10 text-white/20 bg-white/5'
                                                    }`}>
                                                    {slider.status ? 'LIVE' : 'HIDDEN'}
                                                </span>
                                            </div>
                                        </div>

                                        {(slider.button_text || slider.button_link) && (
                                            <div className="flex items-center gap-4 mt-3">
                                                {slider.button_text && (
                                                    <div className="flex items-center gap-2">
                                                        <Icon icon="solar:cursor-bold-duotone" className="w-4 h-4 text-sky-500/50" />
                                                        <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">{slider.button_text}</span>
                                                    </div>
                                                )}
                                                {slider.button_link && (
                                                    <div className="flex items-center gap-2">
                                                        <Icon icon="solar:link-round-bold-duotone" className="w-4 h-4 text-sky-500/50" />
                                                        <span className="text-[10px] font-bold text-white/20 truncate max-w-[200px]">{slider.button_link}</span>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-3 mt-6 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 duration-500">
                                        <button
                                            onClick={() => toggleStatus(slider.id, slider.status)}
                                            className={`h-11 px-5 rounded-xl border transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest ${slider.status
                                                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20'
                                                : 'bg-white/5 border-white/10 text-white/40 hover:text-white hover:border-white/30'
                                                }`}
                                        >
                                            <Icon icon="solar:power-bold" className="w-4 h-4" />
                                            {slider.status ? 'Deactivate' : 'Activate'}
                                        </button>
                                        <button
                                            onClick={() => handleOpenModal(slider)}
                                            className="h-11 px-5 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 flex items-center gap-2 transition-all text-[10px] font-black uppercase tracking-widest"
                                        >
                                            <Icon icon="solar:pen-bold-duotone" className="w-4 h-4" />
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(slider.id)}
                                            className="h-11 w-11 rounded-xl bg-white/5 border border-white/10 text-white/20 hover:text-rose-500 hover:bg-rose-500/10 hover:border-rose-500/20 flex items-center justify-center transition-all"
                                        >
                                            <Icon icon="solar:trash-bin-trash-bold-duotone" className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Create/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-[#050505]/95 backdrop-blur-2xl animate-in fade-in duration-500" onClick={() => setShowModal(false)} />

                    <form onSubmit={handleSave} className="relative w-full max-w-3xl bg-[#0F0F0F] border border-white/10 rounded-[3.5rem] shadow-4xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 max-h-[90vh] overflow-y-auto scrollbar-none">
                        {/* Modal Header */}
                        <div className="p-10 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-sky-500/5 to-transparent sticky top-0 z-10 bg-[#0F0F0F]">
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-500">
                                    <Icon icon={isEditing ? "solar:pen-new-square-bold-duotone" : "solar:slider-horizontal-bold-duotone"} className="w-7 h-7" />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black text-white tracking-tighter italic uppercase">{isEditing ? 'Edit Slide' : 'New Slide'}</h2>
                                    <p className="text-[9px] text-white/30 uppercase font-black tracking-[0.4em]">{isEditing ? `SLIDE_ID: #${currentSlider.id}` : 'DEPLOY NEW VISUAL ASSET'}</p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                                className="w-14 h-14 rounded-2xl bg-white/5 hover:bg-rose-500/10 hover:text-rose-500 text-white/20 flex items-center justify-center transition-all active:scale-90"
                            >
                                <Icon icon="solar:close-circle-bold-duotone" className="w-7 h-7" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-12 space-y-10">
                            {/* Image Upload */}
                            <div className="space-y-4">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-1 italic">Banner Image {!isEditing && <span className="text-rose-400">*</span>}</label>
                                <div
                                    onClick={() => fileInputRef.current?.click()}
                                    className="relative group cursor-pointer rounded-3xl border-2 border-dashed border-white/10 hover:border-sky-500/30 transition-all overflow-hidden"
                                >
                                    {imagePreview ? (
                                        <div className="relative h-56">
                                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <div className="flex flex-col items-center gap-3">
                                                    <Icon icon="solar:camera-bold-duotone" className="w-10 h-10 text-sky-500" />
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-white">Click to Replace</span>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="h-56 flex flex-col items-center justify-center gap-4 text-white/20">
                                            <Icon icon="solar:cloud-upload-bold-duotone" className="w-16 h-16" />
                                            <p className="text-[10px] font-black uppercase tracking-widest">Click to Upload Banner Image</p>
                                            <p className="text-[9px] font-bold text-white/10">Recommended: 1920x600px • Max 5MB</p>
                                        </div>
                                    )}
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                </div>
                            </div>

                            {/* Title */}
                            <div className="space-y-4">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-1 italic">Slide Title <span className="text-rose-400">*</span></label>
                                <div className="relative group">
                                    <Icon icon="solar:text-bold" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-sky-500 transition-colors w-5 h-5" />
                                    <input
                                        type="text"
                                        required
                                        value={currentSlider.title}
                                        onChange={e => setCurrentSlider({ ...currentSlider, title: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-3xl py-6 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-sky-500/50 focus:ring-4 focus:ring-sky-500/10 transition-all"
                                        placeholder="Summer Collection 2026..."
                                    />
                                </div>
                            </div>

                            {/* Subtitle */}
                            <div className="space-y-4">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-1 italic">Subtitle <span className="text-rose-400">*</span></label>
                                <div className="relative group">
                                    <Icon icon="solar:document-text-bold-duotone" className="absolute left-6 top-6 text-white/20 group-focus-within:text-sky-500 transition-colors w-5 h-5" />
                                    <textarea
                                        required
                                        rows={3}
                                        value={currentSlider.subtitle}
                                        onChange={e => setCurrentSlider({ ...currentSlider, subtitle: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-3xl py-6 pl-16 pr-8 text-white text-sm font-bold focus:outline-none focus:border-sky-500/50 focus:ring-4 focus:ring-sky-500/10 transition-all resize-none"
                                        placeholder="Discover amazing deals and exclusive offers..."
                                    />
                                </div>
                            </div>

                            {/* Button Text & Link */}
                            <div className="grid grid-cols-2 gap-10">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-1 italic">Button Text</label>
                                    <div className="relative group">
                                        <Icon icon="solar:cursor-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-sky-500 transition-colors w-5 h-5" />
                                        <input
                                            type="text"
                                            value={currentSlider.button_text}
                                            onChange={e => setCurrentSlider({ ...currentSlider, button_text: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-3xl py-6 pl-16 pr-8 text-white text-[11px] font-black italic focus:outline-none focus:border-sky-500/50 transition-all"
                                            placeholder="Shop Now"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-1 italic">Button Link</label>
                                    <div className="relative group">
                                        <Icon icon="solar:link-round-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-sky-500 transition-colors w-5 h-5" />
                                        <input
                                            type="text"
                                            value={currentSlider.button_link}
                                            onChange={e => setCurrentSlider({ ...currentSlider, button_link: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-3xl py-6 pl-16 pr-8 text-white text-[11px] font-black italic focus:outline-none focus:border-sky-500/50 transition-all font-mono"
                                            placeholder="/shop or https://..."
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Order & Status */}
                            <div className="grid grid-cols-2 gap-10">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-1 italic">Display Order</label>
                                    <div className="relative group">
                                        <Icon icon="solar:sort-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-sky-500 transition-colors w-5 h-5" />
                                        <input
                                            type="number"
                                            min="0"
                                            value={currentSlider.order}
                                            onChange={e => setCurrentSlider({ ...currentSlider, order: parseInt(e.target.value) || 0 })}
                                            className="w-full bg-white/5 border border-white/10 rounded-3xl py-6 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-sky-500/50 transition-all"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 px-1 italic">Status</label>
                                    <button
                                        type="button"
                                        onClick={() => setCurrentSlider({ ...currentSlider, status: !currentSlider.status })}
                                        className={`w-full rounded-3xl py-6 px-8 border transition-all flex items-center justify-between ${currentSlider.status
                                            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                                            : 'bg-white/5 border-white/10 text-white/30'
                                            }`}
                                    >
                                        <span className="text-sm font-black italic uppercase">{currentSlider.status ? 'Active / Live' : 'Hidden / Draft'}</span>
                                        <div className={`w-14 h-8 rounded-full transition-all relative ${currentSlider.status ? 'bg-emerald-500' : 'bg-white/10'}`}>
                                            <div className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg transition-all ${currentSlider.status ? 'left-7' : 'left-1'}`} />
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-12 border-t border-white/5 bg-white/[0.01] flex gap-6">
                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                                className="flex-1 h-16 rounded-2xl bg-white/5 text-white/40 font-black text-[11px] uppercase tracking-[0.2em] hover:bg-white/10 hover:text-white transition-all shadow-xl active:scale-95"
                            >
                                Discard
                            </button>
                            <button
                                type="submit"
                                disabled={saving}
                                className="flex-[2] h-16 rounded-2xl bg-white text-black font-black text-[11px] uppercase tracking-[0.2em] hover:bg-sky-500 hover:text-white transition-all shadow-2xl shadow-white/5 active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50"
                            >
                                {saving ? (
                                    <>
                                        <Icon icon="solar:refresh-circle-bold-duotone" className="w-5 h-5 animate-spin" />
                                        DEPLOYING...
                                    </>
                                ) : (
                                    <>
                                        <Icon icon="solar:shield-check-bold-duotone" className="w-5 h-5" />
                                        {isEditing ? 'UPDATE SLIDE' : 'DEPLOY SLIDE'}
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AdminSliders;
