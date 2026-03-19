const Adoption = require('../models/Adoption');
const PetModel = require('../models/Pet');

exports.applyForAdoption = async (req, res) => {
  try {
    const { petId } = req.body;
    const pet = await PetModel.findById(petId);
    
    if (!pet) return res.status(404).json({ message: 'Pet not found' });
    if (pet.status !== 'available') {
      return res.status(400).json({ message: 'Pet is not available for adoption' });
    }

    // Check if user has already applied for this pet
    const existingApplication = await Adoption.findOne({ user: req.user.id, pet: petId });
    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied for this pet' });
    }

    const application = await Adoption.create({ user: req.user.id, pet: petId });
    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getUserApplications = async (req, res) => {
  try {
    const apps = await Adoption.find({ user: req.user.id })
      .populate('pet')
      .sort({ createdAt: -1 });
    res.json(apps);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getAllApplications = async (req, res) => {
  try {
    const apps = await Adoption.find()
      .populate('user', 'name email')
      .populate('pet')
      .sort({ createdAt: -1 });
    res.json(apps);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['approved', 'rejected', 'pending'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const app = await Adoption.findById(req.params.id);
    if (!app) return res.status(404).json({ message: 'Application not found' });

    app.status = status;
    await app.save();

    // If approved, update pet status automatically
    if (status === 'approved') {
      await PetModel.findByIdAndUpdate(app.pet, { status: 'adopted' });
      
      // Optionally reject other applications for the same pet
      await Adoption.updateMany(
        { pet: app.pet, _id: { $ne: app._id }, status: 'pending' },
        { status: 'rejected' }
      );
    } else if (status === 'pending' || status === 'rejected') {
       // If was adopted and now changed back, keep pet available (simple logic)
       // But usually we'd want to check if it was previously approved
       // For now, simpler: only 'approved' makes it 'adopted'
    }

    res.json(app);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

